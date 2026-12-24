"use strict";

// Some dependencies (e.g. markdown-it-math) are ES modules loaded via require().
const [nodeMajor, nodeMinor] = process.versions.node.split(".").map(Number);
if (nodeMajor < 22 || (nodeMajor === 22 && nodeMinor < 15)) {
  console.error(
    "EasyDoc requires Node.js 22.15.0 or newer (current: " + process.version + ").\n" +
    "Please update Node.js (https://nodejs.org/), then run `npm install` again."
  );
  process.exit(1);
}

const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const pug = require("pug");
const fm = require("front-matter");
const t = require("./lang/langs.js");
const MiniSearch = require("minisearch");

const baseDir = process.cwd();
const docsDir = path.join(baseDir, "docs");
const distDir = path.join(baseDir, "www");
const navFile = path.join(baseDir, "nav.js");

// run checks if not in main directory
if (__dirname !== baseDir) {
  // check if .env file exists
  if (!fs.existsSync(path.join(baseDir, ".env"))) {
    fs.copyFileSync(path.join(__dirname, ".env"), path.join(baseDir, ".env"));
  }
  // check if docs directory exists
  if (!fs.existsSync(docsDir)) {
    fs.mkdirSync(docsDir);
  }
  // check if nav file exists
  if (!fs.existsSync(navFile)) {
    fs.copyFileSync(path.join(__dirname, "nav.js"), path.join(baseDir, "nav.js"));
  }
  // check if dist directory exists
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
  }
  // check if assets directory exists
  if (!fs.existsSync(path.join(distDir, "assets"))) {
    fs.mkdirSync(path.join(distDir, "assets"));
    fs.mkdirSync(path.join(distDir, "assets", "css"));
    fs.mkdirSync(path.join(distDir, "assets", "fonts"));
    fs.mkdirSync(path.join(distDir, "assets", "js"));
    // copy assets
    fs.copyFileSync(
      path.join(__dirname, "www", "assets", "css", "style.min.css"),
      path.join(distDir, "assets", "css", "style.min.css")
    );
    fs.copyFileSync(
      path.join(__dirname, "www", "assets", "css", "prism.min.css"),
      path.join(distDir, "assets", "css", "prism.min.css")
    );
    fs.copyFileSync(
      path.join(__dirname, "www", "assets", "fonts", "EncodeSans.woff2"),
      path.join(distDir, "assets", "fonts", "EncodeSans.woff2")
    );
    fs.copyFileSync(
      path.join(__dirname, "www", "assets", "js", "app.min.js"),
      path.join(distDir, "assets", "js", "app.min.js")
    );
    fs.copyFileSync(
      path.join(__dirname, "www", "assets", "js", "prism.js"),
      path.join(distDir, "assets", "js", "prism.js")
    );
    fs.copyFileSync(
      path.join(__dirname, "www", "assets", "js", "flowchart.min.js"),
      path.join(distDir, "assets", "js", "flowchart.min.js")
    );
    fs.copyFileSync(
      path.join(__dirname, "www", "assets", "js", "mermaid.tiny.min.js"),
      path.join(distDir, "assets", "js", "mermaid.tiny.min.js")
    );
    fs.copyFileSync(
      path.join(__dirname, "www", "assets", "js", "raphael.min.js"),
      path.join(distDir, "assets", "js", "raphael.min.js")
    );
    fs.copyFileSync(
      path.join(__dirname, "www", "assets", "js", "clipboard.min.js"),
      path.join(distDir, "assets", "js", "clipboard.min.js")
    );
  }
  // assets introduced after a project was scaffolded are copied individually,
  // because the block above only runs once, when www/assets does not exist yet
  const distJsDir = path.join(distDir, "assets", "js");
  if (fs.existsSync(distJsDir)) {
    ["vue.global.prod.js", "dashboard.min.js", "navbarsearch.min.js"].forEach((asset) => {
      if (!fs.existsSync(path.join(distJsDir, asset))) {
        fs.copyFileSync(path.join(__dirname, "www", "assets", "js", asset), path.join(distJsDir, asset));
      }
    });
  }
  // check if img directory exists
  if (!fs.existsSync(path.join(distDir, "img"))) {
    fs.mkdirSync(path.join(distDir, "img"));
  }
}

require("dotenv").config();
const nav = require(navFile);

function envBool(name) {
  return String(process.env[name]).toLowerCase() === "true";
}

// "My Page.md" -> "pg-my-page": lowercase, diacritics stripped, whitespace to
// hyphens, everything except [a-z0-9_-] removed.
function pageClassName(file) {
  const slug = path
    .basename(file, path.extname(file))
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9_-]/g, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
  return "pg-" + (slug || "untitled");
}

const withFulltextSearch = envBool("EASYDOC_ENABLE_FULLTEXT_SEARCH");
const generateAutoIndex = envBool("EASYDOC_GENERATE_AUTO_INDEX");
const disablePagesNavigation = envBool("EASYDOC_DISABLE_PAGES_NAVIGATION");
const autoIndexDashboard = generateAutoIndex && envBool("EASYDOC_AUTO_INDEX_SHOW_DASHBOARD");
const navbarSearch = envBool("EASYDOC_NAVBAR_SEARCH");
const disableThemeOverrides = envBool("EASYDOC_DISABLE_THEME_OVERRIDES");

// ./overrides.css is copied into the output on every build; a stale copy is
// removed when the source is gone so it is neither linked nor deployed
const overridesSrc = path.join(baseDir, "overrides.css");
const overridesDest = path.join(distDir, "assets", "css", "overrides.css");
let themeOverridesVersion = null;
if (fs.existsSync(overridesSrc)) {
  const overridesCss = fs.readFileSync(overridesSrc);
  fs.mkdirSync(path.dirname(overridesDest), { recursive: true });
  fs.writeFileSync(overridesDest, overridesCss);
  themeOverridesVersion = crypto.createHash("md5").update(overridesCss).digest("hex").slice(0, 8);
} else if (fs.existsSync(overridesDest)) {
  fs.unlinkSync(overridesDest);
}

const searchIndex = new MiniSearch({
  fields: ["title", "tags", "body", "file_name"],
  idField: "file",
});

const md = require("markdown-it")({
  html: true,
  linkify: true,
  typographer: true,
});
md.use(require("markdown-it-deflist"));

function getCustomContainer(name) {
  let regex = new RegExp(`^${name}(.*)$`, "i");
  return {
    validate: function (params) {
      return params.trim().match(regex);
    },
    render: function (tokens, idx) {
      let m = tokens[idx].info.trim().match(regex);
      if (tokens[idx].nesting === 1) {
        let className = tokens[idx].attrGet("class") ? " " + tokens[idx].attrGet("class") : "";
        // opening tags
        if (m && m[1]) {
          return `
            <div class="custom-container ${name}${className}" tabindex="0">
              <div class="custom-container-title ${name}-title">${md.utils.escapeHtml(m[1])}</div>
              <div class="custom-container-body ${name}-body">\n`;
        } else {
          return `
            <div class="custom-container ${name}${className}">
              <div class="custom-container-body ${name}-body">\n`;
        }
      } else {
        // closing tags
        return "</div>\n</div>\n";
      }
    },
  };
}

md.use(require("markdown-it-container"), "tip", getCustomContainer("tip"));
md.use(require("markdown-it-container"), "info", getCustomContainer("info"));
md.use(require("markdown-it-container"), "warning", getCustomContainer("warning"));
md.use(require("markdown-it-container"), "danger", getCustomContainer("danger"));
md.use(require("markdown-it-container"), "line", getCustomContainer("line"));
// md.use(require("markdown-it-container"), "block");
md.use(require("markdown-it-container"), "details", {
  validate: function (params) {
    return params.trim().match(/^details\s+(.*)$/);
  },
  render: function (tokens, idx) {
    var m = tokens[idx].info.trim().match(/^details\s+(.*)$/);
    if (tokens[idx].nesting === 1) {
      let className = tokens[idx].attrGet("class") ? ' class="' + tokens[idx].attrGet("class") + '"' : "";
      let open = tokens[idx].attrGet("data-open") ? " open" : "";
      return `<details${className}${open}><summary>${md.utils.escapeHtml(m[1])}</summary>\n`;
    } else {
      return "</details>\n";
    }
  },
});

md.use(require("./src/js/markdown-it-flowchart"));
md.use(require("markdown-it-task-lists"));
md.use(require("markdown-it-footnote"));
md.use(require("markdown-it-mark"));
const markdownItAttrs = require("markdown-it-attrs");
md.use(markdownItAttrs, {
  // optional, these are default options
  leftDelimiter: "{",
  rightDelimiter: "}",
  allowedAttributes: [], // empty array = all attributes are allowed
});

// Relative links to Markdown sources (e.g. `other.md#anchor`) work in editors,
// but the built site only contains the .html pages, so point them there.
const defaultRenderLinkOpen =
  md.renderer.rules.link_open ||
  function (tokens, idx, options, env, slf) {
    return slf.renderToken(tokens, idx, options);
  };
md.renderer.rules.link_open = function (tokens, idx, options, env, slf) {
  const token = tokens[idx];
  const href = token.attrGet("href");
  if (href && !/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) {
    const m = href.match(/^([^?#]*)(.*)$/);
    if (m[1].endsWith(".md")) {
      token.attrSet("href", m[1].slice(0, -3) + ".html" + m[2]);
    }
  }
  return defaultRenderLinkOpen(tokens, idx, options, env, slf);
};

// Wrap tables so they can scroll horizontally on small screens (see style.scss).
md.renderer.rules.table_open = function (tokens, idx, options, env, slf) {
  return '<div class="table-scroll">\n' + slf.renderToken(tokens, idx, options);
};
md.renderer.rules.table_close = function (tokens, idx, options, env, slf) {
  return slf.renderToken(tokens, idx, options) + "</div>\n";
};

// custom renderer for fenced code blocks
// @see default render in node_modules/markdown-it/dist/markdown-it.js #L3093
const defaultRenderFence = md.renderer.rules.fence;
md.renderer.rules.fence = function (tokens, idx, options, env, slf) {
  // We mimic the default renderer,
  // but we set attributes on the pre tag instead of the code tag
  // otherwise prism.js can not handle data attributes for plugins.
  const token = tokens[idx];
  const info = token.info ? md.utils.unescapeAll(token.info).trim() : "";
  let langName = "",
    langAttrs = "",
    highlighted,
    infoParts,
    helperClass = "";
    // console.log(info);
  if (info && info !== "mermaid") {
    infoParts = info.split(/(\s+)/g);
    langName = infoParts[0];
    langAttrs = infoParts.slice(2).join("");
    if (options.highlight) {
      highlighted = options.highlight(token.content, langName, langAttrs) || md.utils.escapeHtml(token.content);
    } else {
      highlighted = md.utils.escapeHtml(token.content);
    }
    // if token has attribute data-line and has no class line-numbers add class .no-line-numbers
    if (
      token.attrGet("data-line") &&
      (!token.attrGet("class") || token.attrGet("class").indexOf("line-numbers") === -1)
    ) {
      helperClass += " no-line-numbers";
    }
    if (token.attrIndex("class") >= 0) {
      token.attrs[token.attrIndex("class")][1] += " " + options.langPrefix + langName + helperClass;
    } else {
      token.attrPush(["class", options.langPrefix + langName + helperClass]);
    }
    // add id attribute to pre tag
    if (token.attrIndex("id") === -1) {
      token.attrPush(["id", "codeblock-" + idx]);
    }
    return "<pre" + slf.renderAttrs(token) + ">" + "<code>" + highlighted + "</code>" + "</pre>";
  } else if (info === "mermaid") {
    // let code = token.content.trim();
    // add id attribute to pre tag
    if (token.attrIndex("id") === -1) {
      token.attrPush(["id", "mermaid-" + idx]);
    }
    // `<pre class="mermaid">${token.content.trim()}</pre>`;
    return `<pre class="mermaid"` + slf.renderAttrs(token) + ">" + token.content.trim() + "</pre>";
  } else {
    return defaultRenderFence(tokens, idx, options, env, slf);
  }
};
const anchor = require("markdown-it-anchor");
// Unset -> "t-"; an empty value (EASYDOC_HEADING_ID_PREFIX=) disables the prefix.
const headingIdPrefix =
  process.env.EASYDOC_HEADING_ID_PREFIX !== undefined ? process.env.EASYDOC_HEADING_ID_PREFIX : "t-";
md.use(anchor, {
  permalink: anchor.permalink.headerLink(),
  slugify: function (s) {
    return String(headingIdPrefix + s)
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9\-]/gi, "");
  },
});

// Math rendering with markdown-it-math and temml
const mdItMath = require("markdown-it-math/no-default-renderer").default;
const temml = require("temml");

md.use(mdItMath, {
  inlineRenderer: (src) => temml.renderToString(src),
  blockRenderer: (src) => temml.renderToString(src, { displayMode: true }),
});

// Table of contents rendering with markdown-it-table-of-contents
const tocIncludeLevel = process.env.EASYDOC_TOC_INCLUDELEVEL ? process.env.EASYDOC_TOC_INCLUDELEVEL : [1, 2, 3, 4];
const mdItToc = require("markdown-it-table-of-contents");
const templateDir = path.join(__dirname, "templates");
const layout = path.join(templateDir, "layout.pug");
// const distDir = path.join(__dirname, "www");
const rgxExt = /\.(?:md)$/;
const outExt = ".html";

const pages = [];
const renderQueue = [];
const tagCloud = [];
let notLowercaseTags = [];

const mtimeOptions = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
};

function getFromatedMtime(mtime, lang) {
  const suffix = lang === "de" ? " Uhr" : "";
  return new Date(mtime).toLocaleDateString(lang, mtimeOptions) + suffix;
}

const AUTO_INDEX_START = "<!-- easydoc:auto-index:start -->";
const AUTO_INDEX_END = "<!-- easydoc:auto-index:end -->";

function getAutoIndexBlock() {
  return [
    AUTO_INDEX_START,
    '<div id="dashboard"></div>',
    '<script src="assets/js/dashboard.min.js"></script>',
    AUTO_INDEX_END,
  ].join("\n");
}

// Creates docs/index.md when missing and keeps the generated block in sync.
// The file is only written when its content actually changes, otherwise
// `npm run watch` would retrigger itself on every build.
function ensureAutoIndex() {
  if (!generateAutoIndex) {
    return;
  }
  const indexPath = path.join(docsDir, "index.md");
  const block = autoIndexDashboard ? getAutoIndexBlock() : "";

  if (!fs.existsSync(indexPath)) {
    const frontMatter = [
      "---",
      "lang: " + JSON.stringify(process.env.EASYDOC_LANG_FALLBACK || "en"),
      "title: " + JSON.stringify(process.env.EASYDOC_TITLE_FALLBACK || "Documentation"),
      "disableToc: true",
      "---",
      "",
    ].join("\n");
    fs.writeFileSync(indexPath, block ? frontMatter + "\n" + block + "\n" : frontMatter);
    return;
  }

  if (!block) {
    return;
  }

  const current = fs.readFileSync(indexPath, "utf-8");
  const startAt = current.indexOf(AUTO_INDEX_START);
  const endAt = current.indexOf(AUTO_INDEX_END);
  let next;
  if (startAt !== -1 && endAt > startAt) {
    next = current.slice(0, startAt) + block + current.slice(endAt + AUTO_INDEX_END.length);
  } else if (String(process.env.EASYDOC_AUTO_INDEX_POSITION).toLowerCase() === "append") {
    next = current.replace(/\s*$/, "") + "\n\n" + block + "\n";
  } else {
    // prepend inserts after the front matter, never before it
    const frontMatterMatch = current.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
    const head = frontMatterMatch ? frontMatterMatch[0] : "";
    const body = current.slice(head.length).replace(/^\r?\n+/, "");
    next = (head ? head + "\n" : "") + block + "\n\n" + body;
  }
  if (next !== current) {
    fs.writeFileSync(indexPath, next);
  }
}

ensureAutoIndex();

// console.log("Building site...");
fs.readdir(docsDir, (err, files) => {
  if (err) {
    return console.log("Unable to scan directory: " + err);
  }
  // console.log(files);
  files.forEach((file) => {
    // if file is an image, copy it to distDir
    if (file.match(/\.(png|jpe?g|gif|svg)$/)) {
      fs.copyFileSync(path
        .join(docsDir, file), path.join(distDir, file));
    } else if (file.match(/\.(pdf)$/)) {
      fs.copyFileSync(path
        .join(docsDir, file), path.join(distDir, file));
    } else if (file.match(/\.(zip)$/)) {
      fs.copyFileSync(path
        .join(docsDir, file), path.join(distDir, file));
    } else if (file.match(/\.(js)$/)) {
      fs.copyFileSync(path
        .join(docsDir, file), path.join(distDir, file));
    } else if (file.match(/\.(md)$/)) {
      let fmData = fm(fs.readFileSync(path.join(docsDir, file), "utf-8"));
      let stats = fs.statSync(path.join(docsDir, file));
      // console.log(stats);
      if (
        fmData.attributes.tocIncludeLevel &&
        fmData.attributes.tocIncludeLevel.length > 0 &&
        fmData.attributes.tocIncludeLevel !== tocIncludeLevel
      ) {
        md.use(mdItToc, {
          includeLevel: fmData.attributes.tocIncludeLevel,
        });
      } else {
        md.use(mdItToc, {
          includeLevel: tocIncludeLevel,
        });
      }
      // set for every page so the option doesn't leak into the next one
      md.set({ breaks: Boolean(fmData.attributes.breaks) });
      let toc = md.render("[[toc]]\n" + fmData.body);
      toc = toc.match(/<div class="table-of-contents">(.|\s)*?<\/div>/g)[0];
      let lang = fmData.attributes.lang ? fmData.attributes.lang : process.env.EASYDOC_LANG_FALLBACK;
      if (!t[lang]) {
        lang = process.env.EASYDOC_LANG_FALLBACK;
      }
      let title = fmData.attributes.title ? fmData.attributes.title : process.env.EASYDOC_TITLE_FALLBACK;

      let loadMermaid = fmData.attributes.loadMermaid !== undefined
        ? Boolean(fmData.attributes.loadMermaid)
        : envBool("EASYDOC_LOAD_MERMAID");
      let disableFlowchart = fmData.attributes.disableFlowchart !== undefined
        ? Boolean(fmData.attributes.disableFlowchart)
        : envBool("EASYDOC_DISABLE_FLOWCHART");
      let loadVueJs = fmData.attributes.loadVueJs !== undefined
        ? Boolean(fmData.attributes.loadVueJs)
        : envBool("EASYDOC_LOAD_VUEJS");
      if (autoIndexDashboard && file === "index.md") {
        loadVueJs = true;
      }
      const pageDisableThemeOverrides = fmData.attributes.disableThemeOverrides !== undefined
        ? Boolean(fmData.attributes.disableThemeOverrides)
        : disableThemeOverrides;
      if (navbarSearch) {
        loadVueJs = true;
      }
      let disableBrand = fmData.attributes.disableBrand !== undefined
        ? Boolean(fmData.attributes.disableBrand)
        : envBool("EASYDOC_DISABLE_BRAND");
      let navbarClass = disableBrand ? "no_brand" : "";
      let disableToc = fmData.attributes.disableToc !== undefined
        ? Boolean(fmData.attributes.disableToc)
        : envBool("EASYDOC_DISABLE_TOC");
      let disableSiteNav = fmData.attributes.disableSiteNav !== undefined
        ? Boolean(fmData.attributes.disableSiteNav)
        : envBool("EASYDOC_DISABLE_SITE_NAV");
      let disableTagNavigator = fmData.attributes.disableTagNavigator !== undefined
        ? Boolean(fmData.attributes.disableTagNavigator)
        : envBool("EASYDOC_DISABLE_TAG_NAVIGATOR");
      let disableNavigationBar = fmData.attributes.disableNavigationBar !== undefined
        ? Boolean(fmData.attributes.disableNavigationBar)
        : envBool("EASYDOC_DISABLE_NAVIGATION_BAR");
      let disableShowPageInfo = fmData.attributes.disableShowPageInfo !== undefined
        ? Boolean(fmData.attributes.disableShowPageInfo)
        : envBool("EASYDOC_DISABLE_SHOW_PAGE_INFO");
      if (disableBrand && disableToc && disableSiteNav && disableTagNavigator) {
        disableNavigationBar = true;
      }
      let disableBurger = false;
      if (!disableBrand && disableToc && disableSiteNav && disableTagNavigator) {
        disableBurger = true;
      }

      let fileOut = file.replace(rgxExt, outExt);
      let tags = fmData.attributes.tags
        ? Array.isArray(fmData.attributes.tags)
          ? fmData.attributes.tags
          : [fmData.attributes.tags]
        : [];

      tags.forEach((tag) => {
        if (tag !== tag.toLowerCase()) {
          notLowercaseTags.push(tag);
        }
        // check if tag exists in tagCloud
        let tagExists = tagCloud.find((item) => item.name === tag);
        if (tagExists) {
          tagExists.count++;
          tagExists.files.push(fileOut);
        } else {
          tagCloud.push({
            name: tag,
            lcname: tag.toLowerCase(),
            count: 1,
            files: [fileOut],
          });
        }
      });
      pages.push({
        title: title,
        lang: lang,
        date: stats.mtime,
        file: fileOut,
        // toc: toc,
        tags: tags,
      });
      // The page list is only complete once every file has been scanned,
      // so the layout is rendered after the loop.
      renderQueue.push({
        file: fileOut,
        lang: lang,
        withNav: !disableNavigationBar && !disableBurger && !disableSiteNav,
        args: {
          toc: toc,
          t: t[lang],
          content: md.render(fmData.body),
          attributes: {
            title: title,
            lang: lang,
            pageClass: pageClassName(file),
            mtime: getFromatedMtime(stats.mtime, lang),
            brandURL: fmData.attributes.brandURL ? fmData.attributes.brandURL : process.env.EASYDOC_BRAND_URL,
            brandName: fmData.attributes.brandName ? fmData.attributes.brandName : process.env.EASYDOC_BRAND_NAME,
            brandSecondary: fmData.attributes.brandSecondary
              ? fmData.attributes.brandSecondary
              : process.env.EASYDOC_BRAND_SECONDARY,
            disableBrand: disableBrand,
            navbarClass: navbarClass,
            disableToc: disableToc,
            disableSiteNav: disableSiteNav,
            disableTagNavigator: disableTagNavigator,
            disableNavigationBar: disableNavigationBar,
            disableBurger: disableBurger,
            disableShowPageInfo: disableShowPageInfo,
            tags: tags,
            // Tag chips in page info drive the navbar search, which needs the navbar.
            pageInfoTagSearch: navbarSearch && !disableNavigationBar,
            loadVueJs: loadVueJs,
            loadMermaid: loadMermaid,
            disableFlowchart: disableFlowchart,
            navbarSearch: navbarSearch,
            themeOverrides: Boolean(themeOverridesVersion) && !pageDisableThemeOverrides,
            themeOverridesVersion: themeOverridesVersion,
          },
        },
      });
      if (withFulltextSearch) {
        searchIndex.add({
          title: title,
          tags: tags.join(" "),
          body: fmData.body,
          file_name: fileOut,
          file: fileOut,
        });
      }
    }
  });

  if (notLowercaseTags.length > 0) {
    notLowercaseTags.forEach((nlcName) => {
      let nlcTag = tagCloud.find((item) => item.name === nlcName);
      let lcTag = tagCloud.find((item) => item.name === nlcName.toLowerCase());
      if (lcTag) {
        let count = 0;
        nlcTag.files.forEach((file) => {
          if (!lcTag.files.includes(file)) {
            lcTag.files.push(file);
            count++;
          }
        });
        // add nlcTag count to lcTag count
        lcTag.count += count;
        // add lcTag files to nlcTag files
        nlcTag.files = lcTag.files;
        // add lcTag count to nlcTag count
        nlcTag.count = lcTag.count;
      }
      notLowercaseTags.forEach((nlcName2) => {
        if (nlcName !== nlcName2 && nlcName.toLowerCase() === nlcName2.toLowerCase()) {
          // console.log("Duplicate tag: " + nlcName);
          let nlcTag2 = tagCloud.find((item) => item.name === nlcName2);
          let count = 0;
          nlcTag.files.forEach((file) => {
            if (!nlcTag2.files.includes(file)) {
              nlcTag2.files.push(file);
              count++;
            }
          });
          // add nlcTag count to nlcTag2 count
          nlcTag2.count += count;
          // add nlcTag2 files to nlcTag files
          nlcTag.files = nlcTag2.files;
          // add nlcTag2 count to nlcTag count
          nlcTag.count = nlcTag2.count;
        }
      });
    });
  }

  // sort tagCloud alphabetically
  tagCloud.sort((a, b) => {
    if (a.lcname < b.lcname) {
      return -1;
    }
    if (a.lcname > b.lcname) {
      return 1;
    }
    return 0;
  });

  const pagesNav = pages.slice().sort((a, b) => a.title.localeCompare(b.title));

  renderQueue.forEach((item) => {
    let navigation = "";
    let pagenav = "";
    if (item.withNav) {
      navigation = pug.renderFile(path.join(templateDir, "nav.pug"), {
        nav: nav.nav,
        lang: item.lang,
        t: t[item.lang],
        file: item.file,
      });
      if (!disablePagesNavigation) {
        pagenav = pug.renderFile(path.join(templateDir, "pagesnav.pug"), {
          pages: pagesNav,
          lang: item.lang,
          t: t[item.lang],
          file: item.file,
        });
      }
    }
    item.args.sitenav = navigation;
    item.args.pagesnav = pagenav;
    fs.writeFileSync(path.join(distDir, item.file), pug.renderFile(layout, item.args));
  });

  const metaConfig = {
    lang_fallback: process.env.EASYDOC_LANG_FALLBACK,
    title_fallback: process.env.EASYDOC_TITLE_FALLBACK,
    brand_url: process.env.EASYDOC_BRAND_URL,
    brand_name: process.env.EASYDOC_BRAND_NAME,
    brand_secondary: process.env.EASYDOC_BRAND_SECONDARY,
    disable_brand: envBool("EASYDOC_DISABLE_BRAND"),
    disable_toc: envBool("EASYDOC_DISABLE_TOC"),
    disable_site_nav: envBool("EASYDOC_DISABLE_SITE_NAV"),
    disable_tag_navigator: envBool("EASYDOC_DISABLE_TAG_NAVIGATOR"),
    disable_navigation_bar: envBool("EASYDOC_DISABLE_NAVIGATION_BAR"),
    // disable_burger: Boolean(process.env.EASYDOC_DISABLE_BURGER),
    toc_include_level: tocIncludeLevel,
    enable_fulltext_search: withFulltextSearch,
    easydoc_search_api_url: process.env.EASYDOC_SEARCH_API_URL,
    auto_index_init_show_all: envBool("EASYDOC_AUTO_INDEX_INIT_SHOW_ALL"),
    navbar_search: envBool("EASYDOC_NAVBAR_SEARCH"),
    // search_index: searchIndex.toJSON(),
  };

  fs.writeFileSync(
    path.join(distDir, "meta.js"),
    `const easydocMeta = {
      config: ${JSON.stringify(metaConfig)},
      t: ${JSON.stringify(t)},
      pages: ${JSON.stringify(pages)},
      tags: ${JSON.stringify(tagCloud)}
    };`
  );

  if (withFulltextSearch) {
    // console.log("Building " + baseDir + "/searchIndex.json");
    fs.writeFileSync(path.join(baseDir, "searchIndex.json"), JSON.stringify(searchIndex));
  }
});
