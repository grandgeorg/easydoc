"use strict";

const path = require("path");
const fs = require("fs");
const { spawnSync } = require("child_process");

require("dotenv").config();

const baseDir = process.cwd();
const distDir = path.join(baseDir, "www");

function fail(message) {
  console.error("[deploy] " + message);
  process.exit(1);
}

// 1. Always build first (spawn easydoc's index.js in the target's cwd).
console.log("[deploy] Building site...");
const build = spawnSync(process.execPath, [path.join(__dirname, "index.js")], {
  cwd: baseDir,
  stdio: "inherit",
});
if (build.status !== 0) {
  fail("Build failed. Aborting deployment.");
}

if (!fs.existsSync(distDir)) {
  fail("Build output directory not found: " + distDir);
}

// 2. Dispatch by deployment type.
const deployType = String(process.env.EASYDOC_DEPLOY_TYPE || "sftp").toLowerCase();

switch (deployType) {
  case "sftp":
    deploySftp();
    break;
  case "rsync":
    fail('Deploy type "rsync" is not implemented yet.');
    break;
  case "ftp":
    fail('Deploy type "ftp" is not implemented yet.');
    break;
  case "local":
    fail('Deploy type "local" is not implemented yet.');
    break;
  default:
    fail('Unknown EASYDOC_DEPLOY_TYPE "' + deployType + '". Supported: sftp.');
}

// Splits at commas, except inside glob braces such as "*.{map,txt}".
function parseExcludes(value) {
  return String(value || "")
    .split(/,(?![^{}]*\})/)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) =>
      path.posix.normalize(entry.replace(/\\/g, "/")).replace(/^\/+|\/+$/g, "")
    )
    .filter((entry) => entry && entry !== ".");
}

function matchesExclude(relativePath, pattern) {
  return relativePath === pattern || path.posix.matchesGlob(relativePath, pattern);
}

function toRelativePosix(rootDir, filePath) {
  return path.relative(rootDir, filePath).split(path.sep).join("/");
}

async function deploySftp() {
  const host = process.env.EASYDOC_DEPLOY_SFTP_HOST;
  const username = process.env.EASYDOC_DEPLOY_SFTP_USERNAME;
  const remotePath = process.env.EASYDOC_DEPLOY_SFTP_REMOTE_PATH;
  const port = process.env.EASYDOC_DEPLOY_SFTP_PORT
    ? parseInt(process.env.EASYDOC_DEPLOY_SFTP_PORT, 10)
    : 22;
  const password = process.env.EASYDOC_DEPLOY_SFTP_PASSWORD;
  const privateKeyPath = process.env.EASYDOC_DEPLOY_SFTP_PRIVATE_KEY;
  const passphrase = process.env.EASYDOC_DEPLOY_SFTP_PASSPHRASE;
  const localDir = process.env.EASYDOC_DEPLOY_SFTP_LOCAL_DIR
    ? path.resolve(baseDir, process.env.EASYDOC_DEPLOY_SFTP_LOCAL_DIR)
    : distDir;
  const excludes = parseExcludes(process.env.EASYDOC_DEPLOY_SFTP_EXCLUDE);
  const searchIndexRemotePath = process.env.EASYDOC_DEPLOY_SFTP_SEARCH_INDEX_REMOTE_PATH;

  // Validate required configuration.
  const missing = [];
  if (!host) missing.push("EASYDOC_DEPLOY_SFTP_HOST");
  if (!username) missing.push("EASYDOC_DEPLOY_SFTP_USERNAME");
  if (!remotePath) missing.push("EASYDOC_DEPLOY_SFTP_REMOTE_PATH");
  if (!privateKeyPath && !password) {
    missing.push("EASYDOC_DEPLOY_SFTP_PRIVATE_KEY or EASYDOC_DEPLOY_SFTP_PASSWORD");
  }
  if (missing.length > 0) {
    fail("Missing SFTP configuration in .env: " + missing.join(", "));
  }
  if (!fs.existsSync(localDir)) {
    fail("Local directory to upload does not exist: " + localDir);
  }

  if (excludes.length > 0) {
    console.log("[deploy] Excluding from upload: " + excludes.join(", "));
    const localPaths = fs
      .readdirSync(localDir, { recursive: true })
      .map((entry) => entry.split(path.sep).join("/"));
    for (const pattern of excludes) {
      if (!localPaths.some((localPath) => matchesExclude(localPath, pattern))) {
        console.warn(
          '[deploy] EASYDOC_DEPLOY_SFTP_EXCLUDE entry "' + pattern + '" matches nothing in ' + localDir
        );
      }
    }
  }

  const connectConfig = { host, port, username };
  // Private key is preferred when provided; otherwise fall back to password.
  if (privateKeyPath) {
    if (!fs.existsSync(privateKeyPath)) {
      fail("SFTP private key not found: " + privateKeyPath);
    }
    connectConfig.privateKey = fs.readFileSync(privateKeyPath);
    if (passphrase) {
      connectConfig.passphrase = passphrase;
    }
  } else {
    connectConfig.password = password;
  }

  const Client = require("ssh2-sftp-client");
  const sftp = new Client();

  try {
    console.log("[deploy] Connecting to " + username + "@" + host + ":" + port + " ...");
    await sftp.connect(connectConfig);
    console.log("[deploy] Uploading " + localDir + " -> " + remotePath + " ...");
    // Merge/overwrite: uploads and overwrites files, never deletes remote files.
    // The filter also runs for directories; rejecting one skips everything below it.
    await sftp.uploadDir(localDir, remotePath, {
      filter: (localPath) => {
        const relativePath = toRelativePosix(localDir, localPath);
        return !excludes.some((pattern) => matchesExclude(relativePath, pattern));
      },
    });
    console.log("[deploy] Upload complete.");

    // Optionally upload the full-text search index to a separate remote path.
    if (searchIndexRemotePath) {
      const localSearchIndex = path.join(baseDir, "searchIndex.json");
      if (!fs.existsSync(localSearchIndex)) {
        console.warn(
          "[deploy] EASYDOC_DEPLOY_SFTP_SEARCH_INDEX_REMOTE_PATH is set but " +
            localSearchIndex +
            " was not found (is full-text search enabled?). Skipping search index upload."
        );
      } else {
        // Treat a path ending in ".json" as a full file path; otherwise as a
        // directory into which searchIndex.json is placed.
        const remoteFile = /\.json$/i.test(searchIndexRemotePath)
          ? searchIndexRemotePath
          : path.posix.join(searchIndexRemotePath, "searchIndex.json");
        console.log("[deploy] Uploading " + localSearchIndex + " -> " + remoteFile + " ...");
        await sftp.put(localSearchIndex, remoteFile);
        console.log("[deploy] Search index upload complete.");
      }
    }
  } catch (err) {
    fail("SFTP deployment failed: " + err.message);
  } finally {
    try {
      await sftp.end();
    } catch (_) {
      // ignore errors while closing the connection
    }
  }
}
