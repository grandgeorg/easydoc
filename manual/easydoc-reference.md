---
tags: ["documentation", "manual", "reference", "markdown", "easydoc"]
title: EasyDoc Reference 🔴🔵
tocIncludeLevel: [1, 2, 3]
---

# EasyDoc Reference {.text-center}

🔴🔵 {.text-center}

---

[![EasyDoc on GitHub](https://img.shields.io/badge/github-EasyDoc-blue?logo=github){.d-inline-block style="margin: 0 0.25rem 0 0;"}](https://github.com/grandgeorg/easydoc)
[![LICENSE](https://img.shields.io/github/license/grandgeorg/easydoc?color=green){.d-inline-block}](https://github.com/grandgeorg/easydoc/blob/master/LICENSE)
{.text-center}

---

## Configuration

### 📜 Global Configuration 
##### ```.env``` file

```ini {.line-numbers .linkable-line-numbers}
# --- Defaults ---
# Make sure to set the defaults below as needed.

# Page language used when a page has no `lang` front matter or its language has no
# UI translation in lang/langs.js (currently: en, de).
EASYDOC_LANG_FALLBACK=en

# Page title used when a page has no `title` front matter.
EASYDOC_TITLE_FALLBACK=Documentation

# Brand link shown in the navigation bar and the footer: target URL, main name and
# a secondary (subtitle) text. 
# Per page front matter: brandURL, brandName, brandSecondary.
EASYDOC_BRAND_URL=https://yourdomain.tld
EASYDOC_BRAND_NAME=Yourcompany
EASYDOC_BRAND_SECONDARY=Yourproject

# Heading levels included in the table of contents.
# per page front matter: tocIncludeLevel.
EASYDOC_TOC_INCLUDELEVEL=[1,2,3,4]

# Prefix for heading IDs / anchors, e.g. "## Install" -> id="t-install".
# Defaults to "t-" when unset; leave the value empty to use no prefix.
# Global only, no front matter override.
# EASYDOC_HEADING_ID_PREFIX=t-

# --- Switches (Enable/Disable) ---

# Hide the brand link in the navigation bar and the footer.
# per page front matter: disableBrand.
# EASYDOC_DISABLE_BRAND=true

# Hide the table of contents in the navigation drawer.
# per page front matter: disableToc.
# EASYDOC_DISABLE_TOC=true

# Hide the site navigation (configured in nav.js) in the navigation drawer.
# per page front matter: disableSiteNav.
# EASYDOC_DISABLE_SITE_NAV=true

# Hide the tag navigator button in the navigation bar.
# per page front matter: disableTagNavigator.
# Tag navigator is considered to be deprecated.
EASYDOC_DISABLE_TAG_NAVIGATOR=true

# Remove the whole top navigation bar incl. brand, theme toggle and navigation drawer.
# per page front matter: disableNavigationBar.
# Also applied automatically when brand, TOC, site nav and tag navigator are all disabled.
# EASYDOC_DISABLE_NAVIGATION_BAR=true

# Page info panel (title, language, tags) toggled by the info button in the page meta bar.
# When navbar search is enabled, clicking a tag in the panel adds it to the search.
# Set to true to remove the panel and its button.
# per page front matter: disableShowPageInfo.
# EASYDOC_DISABLE_SHOW_PAGE_INFO=true

# Pages navigation: collapsible list of all pages (sorted by title) shown below the
# site navigation. Set to true to remove it. Not rendered when the site nav is disabled.
# Global only, no front matter override.
# EASYDOC_DISABLE_PAGES_NAVIGATION=true

# flowchart.js (and Raphael) are loaded by default; set to true to skip them.
# When disabled, ```@flowstart``` blocks show their raw source.
# per page front matter: disableFlowchart.
# EASYDOC_DISABLE_FLOWCHART=true

# Custom theme overrides: ./overrides.css is copied to www/assets/css/ and loaded
# after EasyDoc's CSS. Set to true to stop loading it.
# per page front matter: disableThemeOverrides.
# EASYDOC_DISABLE_THEME_OVERRIDES=true


# --- Loading ---
# Enforce loading of external libraries like Vue.js and Mermaid.js if needed.
# Load Vue.js on every page.
# per page front matter: loadVueJs.
# Forced on by the navbar search and, on the index page, by the auto index dashboard.
EASYDOC_LOAD_VUEJS=true
# Load Mermaid.js to render ```mermaid diagrams ...```.
# per page front matter: loadMermaid.
EASYDOC_LOAD_MERMAID=true


# --- search ---
# Live search input in the navbar. Reuses the dashboard search inside a modal and
# forces Vue.js to be loaded on every page.
EASYDOC_NAVBAR_SEARCH=true

# Fulltext search: the build writes searchIndex.json, which is served by the
# search API (`npm run search`) and queried by the dashboard / navbar search.
# Uses MiniSearch (https://github.com/lucaong/minisearch/)
EASYDOC_ENABLE_FULLTEXT_SEARCH=true

# URL the browser calls for fulltext search. In production use a same-origin path
# behind a reverse proxy, e.g. /some-doc/api/ (trailing slash required).
EASYDOC_SEARCH_API_URL=http://localhost:3000/


# --- Auto index ---
# Master switch. Patches a generated block into docs/index.md,
# creating the file if it does not exist yet.
EASYDOC_GENERATE_AUTO_INDEX=true

# Where the block is inserted the FIRST time: prepend (after the front matter) or append.
# Later builds only replace what is between the markers and leave the block in place.
EASYDOC_AUTO_INDEX_POSITION=prepend

# Render the Vue dashboard (search over tags, title, filename and fulltext).
# Forces Vue.js to be loaded on the index page.
EASYDOC_AUTO_INDEX_SHOW_DASHBOARD=true

# Initial state of the dashboard's "show all pages" switch. When false the page
# list stays empty until something is typed into the search field.
EASYDOC_AUTO_INDEX_INIT_SHOW_ALL=true


# --- Deployment ---
# Deployment type. Currently supported: sftp
EASYDOC_DEPLOY_TYPE=sftp

# SFTP deployment (runs `npm run build`, then uploads the built site).
EASYDOC_DEPLOY_SFTP_HOST=yourdomain.tld
EASYDOC_DEPLOY_SFTP_PORT=22
EASYDOC_DEPLOY_SFTP_USERNAME=user

# Use a private key (preferred) OR a password.
EASYDOC_DEPLOY_SFTP_PRIVATE_KEY=/path/to/id_rsa
EASYDOC_DEPLOY_SFTP_PASSPHRASE=SECRET
# EASYDOC_DEPLOY_SFTP_PASSWORD=

# Remote directory the site is uploaded into.
EASYDOC_DEPLOY_SFTP_REMOTE_PATH=/var/www/vhost/doc.yourdomain.tld/public/some-doc
# Local directory to upload (defaults to the built output: www).
# EASYDOC_DEPLOY_SFTP_LOCAL_DIR=www
# Optional: comma-separated files, folders and globs that are not uploaded. Paths are
# relative to the local directory above, use "/" and are case-sensitive. A folder excludes
# everything in it. "*.map" matches the top level only, "**/*.map" matches at any depth.
# Files that are already on the server are not deleted.
# EASYDOC_DEPLOY_SFTP_EXCLUDE=internal.pdf, img/drafts, **/*.map

# Optional: upload the full-text search index (searchIndex.json) to a separate
# remote path. If the value ends in ".json" it is treated as the full remote file
# path; otherwise it is treated as a remote directory that searchIndex.json is
# placed into. Only uploaded when full-text search is enabled and the file exists.
EASYDOC_DEPLOY_SFTP_SEARCH_INDEX_REMOTE_PATH=/var/www/vhost/doc.yourdomain.tld/private/api/some-doc
```

### 📜 Per page overrides in front matter
##### ```docs/*.md``` files

```markdown
---
lang: de
title: Page Title
tags:
  - tag1
  - tag2
brandURL: https://domain.tld
brandName: My Project
brandSecondary: Research
tocIncludeLevel: [1, 2, 3, 4]
# disableBrand: true
# disableToc: true
# disableSiteNav: true
# disableTagNavigator: true
# disableNavigationBar: true
# disableShowPageInfo: true
# disableThemeOverrides: true
# loadVueJs: true
# loadMermaid: true
# disableFlowchart: true
# breaks: true # convert single line breaks in paragraphs into <br> (default: false)
---
```

Tags also accept the following format:

```markdown
tags: ["tag1", "tag2"]
```

### 📜 Site Navigation
Define individual menu items for site navigation.

##### ```nav.js``` example file
```js
exports.nav = [
  {
    "title": "Easydoc",
    "url": "easydoc.html",
  },
  {
    "title": "Some Title",
    "url": "some-URL",
  }
];
```

::: details 🖿 easydoc directory structure
```filetree
🗁 easydoc
 ├🗀 .git
 ├🗀 .github 🤖
 ├🗀 .vscode
 ├🟢 docs
 │ └🗏 index.md 🖤
 ├🗀 e2e 🧪
 ├🗀 lang 🖊️
 ├🗁 manual 📌
 │ ├🗀 assets
 │ ├🗀 img
 │ ├🗏 easydoc.html
 │ ├🗏 easydoc.md
 │ ├🗏 easydoc-reference.html
 │ └🗏 easydoc-reference.md 
 ├🗀 node_modules
 ├🗀 setup 🖊️
 ├🗀 src 🖊️
 ├🗀 templates 🖊️
 ├🔵 www
 │ ├🗀 assets 🖊️
 │ ├🟢 img
 │ ├🗏 index.html 🖤
 │ └🗏 meta.js 🖤
 ├🗏 .env ✏️
 ├🗏 .gitignore
 ├🗏 .hintrc
 ├🗏 .npmrc
 ├🗏 assets.js
 ├🗏 CLAUDE.md 🤖
 ├🗏 deploy.js 🖊️
 ├🗏 index.js 🖊️
 ├🗏 LICENSE
 ├🗏 nav.js ✏️
 ├🗏 nodemon.json
 ├🗏 package.json
 ├🗏 package-lock.json
 ├🗏 playwright.config.js 🧪
 ├🗏 searchApi.js
 ├🗏 setup.js 🖊️
 ├🗏 setup.js 🖊️
 ├🗏 update.js 🖊️
 ├🗏 README.md
 └🗏 webpack.config.js

╭──────────────────────────═━┈💬┈━═──────────────────────────╮
│  🟢 input directories. Start creating files here.          │
│  🔵 output directory. Html files will be generated here.   │
│  ✏️ configure EasyDoc                                      │
│  🖊️ change EasyDoc                                         │
│  🧪 Testing EasyDoc                                        │
│  🤖 Docs for AI Agents                                     │
│  📌 It's me. You are reading these documents right now.    │
│  🖤 Remove these documentation files for a blank start.    │
╰──────────────────────────═━┈💬┈━═──────────────────────────╯
```
:::

### Search API & Deployment

Fulltext search is made of four parts:

1. `npm run build` writes `searchIndex.json` into the project root (not into `www/`).
2. `npm run deploy` uploads `www/` to the public web root and `searchIndex.json` to a
   private directory on the server.
3. `searchApi.js`, a small Express + MiniSearch service, runs in that private directory
   under pm2 and listens on `127.0.0.1` only.
4. The web server proxies a same‑origin path (e.g. `/some-doc/api/`) to the service. The
   dashboard and the navbar search call `EASYDOC_SEARCH_API_URL?q=<term>`.

#### Local `.env`

```ini
EASYDOC_ENABLE_FULLTEXT_SEARCH=true
# Same-origin path that the web server proxies to the search API (trailing slash required).
# For local testing with `npm run search` use http://localhost:3000/ instead.
EASYDOC_SEARCH_API_URL=/some-doc/api/

EASYDOC_DEPLOY_SFTP_REMOTE_PATH=/var/www/vhost/doc.yourdomain.tld/public/some-doc
EASYDOC_DEPLOY_SFTP_SEARCH_INDEX_REMOTE_PATH=/var/www/vhost/doc.yourdomain.tld/private/api/some-doc
```

#### Search API environment variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `EASYDOC_SEARCH_API_PORT` | `3000` | Port the API listens on. Use a different port for each documentation site. |
| `EASYDOC_SEARCH_API_HOST` | `127.0.0.1` | Interface to bind to. Keep loopback so the API is only reachable through the reverse proxy. |
| `EASYDOC_SEARCH_API_CORS_ORIGIN` | *(unset: any origin, `*`)* | Restrict CORS to one origin, e.g. `https://doc.yourdomain.tld`. Only relevant when the site and the API are on **different** origins. |

::: warning ⚠️ Not read from `.env`
`searchApi.js` reads these variables from the **process environment** only. It does
not load `.env`. On the server, set them in the `env` block of `ecosystem.config.js`
(see below). Locally, set them in the shell before `npm run search`.
:::

#### Server directory layout

```filetree
🗁 /var/www/vhost/doc.yourdomain.tld
 ├🗁 public
 │ └🗁 some-doc               ← EASYDOC_DEPLOY_SFTP_REMOTE_PATH (built site)
 └🗁 private                  ← not reachable from the web
   └🗁 api
     └🗁 some-doc             ← EASYDOC_DEPLOY_SFTP_SEARCH_INDEX_REMOTE_PATH
       ├🗀 logs
       ├🗀 node_modules
       ├🗏 ecosystem.config.js
       ├🗏 package.json
       ├🗏 searchApi.js        ← copy from your scaffolded project
       └🗏 searchIndex.json    ← uploaded by npm run deploy
```

The API only needs three runtime dependencies. Use a minimal `package.json` instead of
the scaffolded one; it doesn't need `nodemon` or the build scripts:

```json
{
  "name": "easydoc-search-some-doc",
  "private": true,
  "dependencies": {
    "cors": "^2.8.6",
    "express": "^5.3.0",
    "minisearch": "^7.2.0"
  }
}
```

```sh
cd /var/www/vhost/doc.yourdomain.tld/private/api/some-doc
mkdir -p logs
npm install --omit=dev
```

::: tip 📗 Keep searchApi.js in sync
`npm run update` refreshes the scaffolded project's `searchApi.js`. Upload it to the server
again afterwards and restart the app (`pm2 restart easydoc-search-some-doc`).
:::

#### pm2 process (`ecosystem.config.js`)

```js
module.exports = {
  apps: [
    {
      name: "easydoc-search-some-doc",
      script: "searchApi.js",
      cwd: "/var/www/vhost/doc.yourdomain.tld/private/api/some-doc",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "256M",
      // the index is loaded once at startup: restart when deploy uploads a new one
      watch: ["searchIndex.json"],
      // give the SFTP upload time to finish before restarting
      watch_delay: 3000,
      ignore_watch: ["node_modules", "logs"],
      env: {
        NODE_ENV: "production",
        EASYDOC_SEARCH_API_HOST: "127.0.0.1",
        EASYDOC_SEARCH_API_PORT: 3110
      },
      error_file: "/var/www/vhost/doc.yourdomain.tld/private/api/some-doc/logs/error.log",
      out_file: "/var/www/vhost/doc.yourdomain.tld/private/api/some-doc/logs/out.log",
      time: true
    }
  ]
};
```

```sh
pm2 start ecosystem.config.js
pm2 save                     # remember the process list
pm2 startup                  # once per server: prints a command that restores the list on boot
pm2 install pm2-logrotate    # once per server: keeps logs/ from growing forever

curl "http://127.0.0.1:3110/?q=test"   # quick check, returns JSON
pm2 logs easydoc-search-some-doc
```

::: info 📘 Notes
- Run pm2 as an unprivileged user that owns the directory, not as root.
- One app per documentation site, each with its own `name`, `cwd` and port.
- If the restart happens on a partially uploaded index, `searchApi.js` exits with an
  error and pm2 starts it again once the file is complete.
- All paths in `ecosystem.config.js` (`cwd`, `error_file`, `out_file`) must point to
  the same directory.
:::

#### Reverse proxy

The trailing slashes matter. They strip the `/some-doc/api/` prefix, so the API receives
`/?q=…`.

##### Apache

Requires `mod_proxy` and `mod_proxy_http` (`a2enmod proxy proxy_http`). Put these lines in
the site's vhost, **before** any broader `ProxyPass` (e.g. `ProxyPass /`), because Apache
uses the first match.

```apacheconf
ProxyPass        /some-doc/api/ http://127.0.0.1:3110/ connectiontimeout=5 timeout=30 retry=0
ProxyPassReverse /some-doc/api/ http://127.0.0.1:3110/
```

##### Nginx

Inside the site's `server { … }` block:

```nginx
location /some-doc/api/ {
    proxy_pass http://127.0.0.1:3110/;
    proxy_connect_timeout 5s;
    proxy_send_timeout 30s;
    proxy_read_timeout 30s;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

#### CORS

When the API is proxied under the same origin as the site (as above), the browser makes
a same‑origin request and CORS doesn't apply. You don't need
`EASYDOC_SEARCH_API_CORS_ORIGIN` and you don't need a `Header set Access-Control-Allow-Origin`
in the vhost for the search. Without the variable, `searchApi.js` already sends
`Access-Control-Allow-Origin: *`.

Set `EASYDOC_SEARCH_API_CORS_ORIGIN` only when the site and the API are on different
origins, e.g. the site on `https://doc.yourdomain.tld` and the API on
`https://api.yourdomain.tld`. Set it to the site's origin instead of `*`.

#### Deploy workflow

```sh
npm run deploy
```

Builds the site, uploads `www/` to `EASYDOC_DEPLOY_SFTP_REMOTE_PATH` and `searchIndex.json`
to `EASYDOC_DEPLOY_SFTP_SEARCH_INDEX_REMOTE_PATH`. pm2 sees the new index and restarts the
search API. You don't need to log in to the server.

---

## Markdown

### Typography & Elements

:::details Typographic replacements
(c) (C) (r) (R) (tm) (TM) +-  
ellipsis .. ellipsis ... ellipsis ..... ellipsis ..... ellipsis ....  
!!!!!! ???? ,,  -- ---  
"Smartypants, double quotes" and 'single quotes'  
```markdown
(c) (C) (r) (R) (tm) (TM) +-  
ellipsis .. ellipsis ... ellipsis ..... ellipsis ..... ellipsis ....  
!!!!!! ???? ,,  -- ---  
"Smartypants, double quotes" and 'single quotes'
```
:::

:::details Emphasis
**This is bold text**  
__This is bold text__  
*This is italic text*  
_This is italic text_  
~~Strikethrough~~
```markdown
**This is bold text**  
__This is bold text__  
*This is italic text*  
_This is italic text_  
~~Strikethrough~~
```
:::

:::details Marked text (highlight)
==Marked text== is rendered as `<mark>` and highlighted like with a text marker.  
Combine it with other emphasis: **==bold and marked==**, ==*marked and italic*==.  
Escape the markers to show them literally: \==not marked==  
Inside inline code nothing is marked: `==not marked==`

```markdown
==Marked text== is rendered as `<mark>` and highlighted like with a text marker.  
Combine it with other emphasis: **==bold and marked==**, ==*marked and italic*==.  
Escape the markers to show them literally: \==not marked==  
Inside inline code nothing is marked: `==not marked==`
```
**Custom Mark Types**

Mark type default
: ==Marked text==

Mark type tip
: ==Marked text=={.tip}

Mark type warning
: ==Marked text=={.warning}

Mark type danger
: ==Marked text=={.danger}

```markdown
Mark type default
: ==Marked text==

Mark type tip
: ==Marked text=={.tip}

Mark type warning
: ==Marked text=={.warning}

Mark type danger
: ==Marked text=={.danger}
```

Provided by [markdown-it-mark](https://github.com/markdown-it/markdown-it-mark).
The markers must touch the text: `a == b` stays as it is, but in plain text
x\==1 and y\==2 would be marked from the first to the second `==` without the
backslashes. Put such expressions into inline code (`x==1`) or escape them (`x\==1`).
The highlight colors follow the theme and can be changed in `overrides.css` with the
`--clr-mark-bg` and `--clr-mark-text` variables:
```css
html[data-theme=dark] {
  --clr-mark-bg: #6b5900;
  --clr-mark-text: #ffffff;
}
html[data-theme=light] {
  --clr-mark-bg: #ffe97a;
  --clr-mark-text: #000000;
}
```
:::

:::details Blockquotes
> Blockquotes can also be nested...
>> ...by using additional greater-than signs right next to each other...
> > > ...or with spaces between arrows.
```markdown
> Blockquotes can also be nested...
>> ...by using additional greater-than signs right next to each other...
> > > ...or with spaces between arrows.
```
:::

#### 
:::details Unordered lists
+ Create a list by starting a line with `+`, `-`, or `*`
+ Sub-lists are made by indenting 2 spaces:
  - Marker character change forces new list start:
    - Ac tristique libero volutpat at
    * Facilisis in pretium nisl aliquet
    - Nulla volutpat aliquam velit
+ Very easy!

```markdown
+ Create a list by starting a line with `+`, `-`, or `*`
+ Sub-lists are made by indenting 2 spaces:
  - Marker character change forces new list start:
    - Ac tristique libero volutpat at
    * Facilisis in pretium nisl aliquet
    - Nulla volutpat aliquam velit
+ Very easy!
```
:::

:::details Ordered lists
1. Lorem ipsum dolor sit amet
2. Consectetur adipiscing elit

Lists can be interrupted and then resumed

3. Integer molestie lorem at massa
4. Ac tristique libero volutpat at
    1. sub in enim justo
    2. sub venenatis vitae
    3. sub consequat vitae
5. Facilisis in pretium nisl aliquet
6. Nulla volutpat aliquam velit

Start numbering with offset:

18. scelerisque ut mollis sed
19. faucibus orci luctus

```markdown
1. Lorem ipsum dolor sit amet
2. Consectetur adipiscing elit

Lists can be interrupted and then resumed

3. Integer molestie lorem at massa
4. Ac tristique libero volutpat at
    1. sub in enim justo
    2. sub venenatis vitae
    3. sub consequat vitae
5. Facilisis in pretium nisl aliquet
6. Nulla volutpat aliquam velit

Start numbering with offset:

18. scelerisque ut mollis sed
19. faucibus orci luctus
```
:::


:::details Definition lists

Some Definition Title 1
: Type: `string`
: Default: `empty`
: Some description

Some Definition Title 2
: Type: `bool`
: Default: `true`
: Some description  
with lazy continuation.

_Other style:_

Term 1
  ~ Definition 1a
  ~ Definition 1a

Term 2
  ~ Definition 2a
  ~ Definition 2b

```markdown
Some Definition Title 1
: Type: `string`
: Default: `empty`
: Some description

Some Definition Title 2
: Type: `bool`
: Default: `true`
: Some description  
with lazy continuation.

_Other style:_

Term 1
  ~ Definition 1a
  ~ Definition 1b

Term 2
  ~ Definition 2a
  ~ Definition 2b
```
:::

:::details Tables

| Option | Description | active |
| ------ | ----------- |:------:|
| data   | path to data files to supply the data that will be passed into templates. | ✅ |
| engine | engine to be used for processing templates. Handlebars is the default. | ❌ |
| ext    | extension to be used for dest files. | ✅ |

Right aligned columns

| Option | Description | active |
| ------:| -----------:|:------:|
| data   | path to data files to supply the data that will be passed into templates. | ✅ |
| engine | engine to be used for processing templates. Handlebars is the default. | ❌ |
| ext    | extension to be used for dest files. | ❌ |

```markdown
| Option | Description | active |
| ------ | ----------- |:------:|
| data   | path to data files to supply the data that will be passed into templates. | ✅ |
| engine | engine to be used for processing templates. Handlebars is the default. | ❌ |
| ext    | extension to be used for dest files. | ✅ |

Right aligned columns

| Option | Description | active |
| ------:| -----------:|:------:|
| data   | path to data files to supply the data that will be passed into templates. | ✅ |
| engine | engine to be used for processing templates. Handlebars is the default. | ❌ |
| ext    | extension to be used for dest files. | ❌ |
```
:::

:::details Links
[metager](https://metager.de/)  
[metager with title](https://metager.de/ "MetaGer")  
Autoconverted link https://grandgeorg.de  
```markdown
[metager](https://metager.de/)  
[metager with title](https://metager.de/ "MetaGer")  
Autoconverted link https://grandgeorg.de  
```
Relative links to Markdown files are converted to the built HTML pages, so
`[Setup](setup.md#install)` becomes a link to `setup.html#install`. Absolute URLs
and raw HTML `<a>` tags are left unchanged.
:::

:::details Images
##### Fullsize {.text-center}
![Test blue and transparent](img/test-blue-1920x1080.png)
##### Small with title {.text-center}
![Test green and transparent](img/test-green-320x180.png "Test Image small")
```markdown
##### Fullsize {.text-center}
![Test blue and transparent](img/test-blue-1920x1080.png)
##### Small with title {.text-center}
![Test green and transparent](img/test-green-320x180.png "Test Image small")
```
:::

### Markdown Plugins

:::details flowcharts {.closeOnLoad data-open="true"}

Refer to the documentation from [flowchart.js](https://flowchart.js.org/)

#### Example 1

@flowstart
st=>start: Start
e=>end: The End
op1=>operation: My Operation|current
sub1=>subroutine: My Subroutine
cond=>condition: Has option?
io=>inputoutput: catch something...

st->op1->cond
cond(yes)->io->e
cond(no)->sub1(right)->op1
@flowend

#### Example 2

@flowstart
st=>start: Start:>https://grandgeorg.de[blank]
e=>end:>https://grandgeorg.de
op1=>operation: My Operation
sub1=>subroutine: My Subroutine
cond=>condition: Yes
or No?:>https://grandgeorg.de
io=>inputoutput: catch something...
para=>parallel: parallel tasks

st->op1->cond
cond(yes)->io->e
cond(no)->para
para(path1, bottom)->sub1(right)->op1
para(path2, top)->op1
@flowend

```markdown
#### Example 1

@flowstart
st=>start: Start
e=>end: The End
op1=>operation: My Operation|current
sub1=>subroutine: My Subroutine
cond=>condition: Has option?
io=>inputoutput: catch something...

st->op1->cond
cond(yes)->io->e
cond(no)->sub1(right)->op1
@flowend

#### Example 2

@flowstart
st=>start: Start:>https://grandgeorg.de[blank]
e=>end:>https://grandgeorg.de
op1=>operation: My Operation
sub1=>subroutine: My Subroutine
cond=>condition: Yes
or No?:>https://grandgeorg.de
io=>inputoutput: catch something...
para=>parallel: parallel tasks

st->op1->cond
cond(yes)->io->e
cond(no)->para
para(path1, bottom)->sub1(right)->op1
para(path2, top)->op1
@flowend
```
:::

:::details mermaid {.closeOnLoad data-open="true"}

Refer to the documentation from [Mermaid](https://mermaid.js.org/)

#### Flowchart - Network Diagram - Theme "dark" (default in easydocs)

```mermaid
graph TD
    subgraph "`**Internet**`"
        A[Client PC]
    end

    subgraph Your Network Perimeter
        B[OPNsense Firewall Public IP] --- C(OpenVPN Server)
    end

    subgraph Internal Network e.g. DMZ
        D[Ubuntu Jumphost Private IP]
    end

    subgraph Secure Internal Network
        E[Internal Windows RDP Server Private IP]
    end

    A -- "1\. Initiate OpenVPN Connection" --> B
    B -- "OpenVPN Traffic" --> C
    C -- "Encrypted Tunnel over Internet" --> D
    D -- "(SSH Server on Jumphost)" --> F(SSH Tunnel Local Port Forwarding)
    A -- "RDP Client Connects to localhost:3389" --> F
    F -- "2\. SSH Tunnel Forwards RDP Traffic" --> E
    E -- "RDP Response Back" --> F
    F -- "RDP Data Back through Tunnel" --> A

    style A fill:#909,stroke:#afafaf,stroke-width:2px
    style B fill:#33a,stroke:#afafaf,stroke-width:2px
    style C fill:#006900,stroke:#afafaf,stroke-width:2px
    style D fill:#a33,stroke:#afafaf,stroke-width:2px
    style E fill:#716101,stroke:#afafaf,stroke-width:2px
    style F fill:#97003b,stroke:#afafaf,stroke-width:2px
```

#### Flowchart - Network Diagram - Theme "default"

```mermaid{id="mermaid-network-diagram-11"}
---
config:
  theme: 'default'
---
graph TD
    subgraph "`**Internet**`"
        A[Client PC]
    end

    subgraph Your Network Perimeter
        B[OPNsense Firewall Public IP] --- C(OpenVPN Server)
    end

    subgraph Internal Network e.g. DMZ
        D[Ubuntu Jumphost Private IP]
    end

    subgraph Secure Internal Network
        E[Internal Windows RDP Server Private IP]
    end

    A -- "1\. Initiate OpenVPN Connection" --> B
    B -- "OpenVPN Traffic" --> C
    C -- "Encrypted Tunnel over Internet" --> D
    D -- "(SSH Server on Jumphost)" --> F(SSH Tunnel Local Port Forwarding)
    A -- "RDP Client Connects to localhost:3389" --> F
    F -- "2\. SSH Tunnel Forwards RDP Traffic" --> E
    E -- "RDP Response Back" --> F
    F -- "RDP Data Back through Tunnel" --> A
```
<style>
  #mermaid-network-diagram-11 {
    background-color: #f0f0f0;
  }
</style>

#### Flowchart - Network Diagram - Theme "neutral"

```mermaid{id="mermaid-network-diagram-12"}
---
config:
  theme: 'neutral'
---
graph TD
    subgraph "`**Internet**`"
        A[Client PC]
    end

    subgraph Your Network Perimeter
        B[OPNsense Firewall Public IP] --- C(OpenVPN Server)
    end

    subgraph Internal Network e.g. DMZ
        D[Ubuntu Jumphost Private IP]
    end

    subgraph Secure Internal Network
        E[Internal Windows RDP Server Private IP]
    end

    A -- "1\. Initiate OpenVPN Connection" --> B
    B -- "OpenVPN Traffic" --> C
    C -- "Encrypted Tunnel over Internet" --> D
    D -- "(SSH Server on Jumphost)" --> F(SSH Tunnel Local Port Forwarding)
    A -- "RDP Client Connects to localhost:3389" --> F
    F -- "2\. SSH Tunnel Forwards RDP Traffic" --> E
    E -- "RDP Response Back" --> F
    F -- "RDP Data Back through Tunnel" --> A
```
<style>
  #mermaid-network-diagram-12 {
    background-color: #f0f0f0;
  }
</style>

#### Flowchart - Network Diagram - Theme "forest"

```mermaid{id="mermaid-network-diagram-10"}
---
config:
  theme: 'forest'
---
graph TD
    subgraph "`**Internet**`"
        A[Client PC]
    end

    subgraph Your Network Perimeter
        B[OPNsense Firewall Public IP] --- C(OpenVPN Server)
    end

    subgraph Internal Network e.g. DMZ
        D[Ubuntu Jumphost Private IP]
    end

    subgraph Secure Internal Network
        E[Internal Windows RDP Server Private IP]
    end

    A -- "1\. Initiate OpenVPN Connection" --> B
    B -- "OpenVPN Traffic" --> C
    C -- "Encrypted Tunnel over Internet" --> D
    D -- "(SSH Server on Jumphost)" --> F(SSH Tunnel Local Port Forwarding)
    A -- "RDP Client Connects to localhost:3389" --> F
    F -- "2\. SSH Tunnel Forwards RDP Traffic" --> E
    E -- "RDP Response Back" --> F
    F -- "RDP Data Back through Tunnel" --> A
```
<style>
  #mermaid-network-diagram-10 {
    background-color: #f0f0f0;
  }
</style>

#### Journey

```mermaid
journey
    title My working day
    section Go to work
      Make tea: 5: Me
      Go upstairs: 3: Me
      Do work: 1: Me, Cat
    section Go home
      Go downstairs: 5: Me
      Sit down: 5: Me
```

#### GANTT Diagram

```mermaid{id="mermaid-gantt-10"}
gantt
    dateFormat  YYYY-MM-DD
    title       Adding GANTT diagram functionality to mermaid
    excludes    weekends
    %% (`excludes` accepts specific dates in YYYY-MM-DD format, days of the week ("sunday") or "weekends", but not the word "weekdays".)

    section A section
    Completed task            :done,    des1, 2014-01-06,2014-01-08
    Active task               :active,  des2, 2014-01-09, 3d
    Future task               :         des3, after des2, 5d
    Future task2              :         des4, after des3, 5d

    section Critical tasks
    Completed task in the critical line :crit, done, 2014-01-06,24h
    Implement parser and jison          :crit, done, after des1, 2d
    Create tests for parser             :crit, active, 3d
    Future task in critical line        :crit, 5d
    Create tests for renderer           :2d
    Add to mermaid                      :until isadded
    Functionality added                 :milestone, isadded, 2014-01-25, 0d

    section Documentation
    Describe gantt syntax               :active, a1, after des1, 3d
    Add gantt diagram to demo page      :after a1  , 20h
    Add another diagram to demo page    :doc1, after a1  , 48h

    section Last section
    Describe gantt syntax               :after doc1, 3d
    Add gantt diagram to demo page      :20h
    Add another diagram to demo page    :48h

```
<style>
  #mermaid-gantt-10 .done0 {
      fill: #060 !important;
  }
  #mermaid-gantt-10 .doneCrit1 {
      fill: #660 !important;
  }
</style>

#### GANTT Diagram with Theme "default"

```mermaid{id="mermaid-gantt-12"}
---
config:
  theme: 'default'
---
gantt
    dateFormat  YYYY-MM-DD
    title       Adding GANTT diagram functionality to mermaid
    excludes    weekends
    %% (`excludes` accepts specific dates in YYYY-MM-DD format, days of the week ("sunday") or "weekends", but not the word "weekdays".)

    section A section
    Completed task            :done,    des1, 2014-01-06,2014-01-08
    Active task               :active,  des2, 2014-01-09, 3d
    Future task               :         des3, after des2, 5d
    Future task2              :         des4, after des3, 5d

    section Critical tasks
    Completed task in the critical line :crit, done, 2014-01-06,24h
    Implement parser and jison          :crit, done, after des1, 2d
    Create tests for parser             :crit, active, 3d
    Future task in critical line        :crit, 5d
    Create tests for renderer           :2d
    Add to mermaid                      :until isadded
    Functionality added                 :milestone, isadded, 2014-01-25, 0d

    section Documentation
    Describe gantt syntax               :active, a1, after des1, 3d
    Add gantt diagram to demo page      :after a1  , 20h
    Add another diagram to demo page    :doc1, after a1  , 48h

    section Last section
    Describe gantt syntax               :after doc1, 3d
    Add gantt diagram to demo page      :20h
    Add another diagram to demo page    :48h

```
<style>
  #mermaid-gantt-12 {
    background-color: #f3f3f3;
  }
</style>

#### GANTT Diagram with Theme "forest"

```mermaid{id="mermaid-gantt-11"}
---
config:
  theme: 'forest'
---
gantt
    dateFormat  YYYY-MM-DD
    title       Adding GANTT diagram functionality to mermaid
    excludes    weekends
    %% (`excludes` accepts specific dates in YYYY-MM-DD format, days of the week ("sunday") or "weekends", but not the word "weekdays".)

    section A section
    Completed task            :done,    des1, 2014-01-06,2014-01-08
    Active task               :active,  des2, 2014-01-09, 3d
    Future task               :         des3, after des2, 5d
    Future task2              :         des4, after des3, 5d

    section Critical tasks
    Completed task in the critical line :crit, done, 2014-01-06,24h
    Implement parser and jison          :crit, done, after des1, 2d
    Create tests for parser             :crit, active, 3d
    Future task in critical line        :crit, 5d
    Create tests for renderer           :2d
    Add to mermaid                      :until isadded
    Functionality added                 :milestone, isadded, 2014-01-25, 0d

    section Documentation
    Describe gantt syntax               :active, a1, after des1, 3d
    Add gantt diagram to demo page      :after a1  , 20h
    Add another diagram to demo page    :doc1, after a1  , 48h

    section Last section
    Describe gantt syntax               :after doc1, 3d
    Add gantt diagram to demo page      :20h
    Add another diagram to demo page    :48h

```
<style>
  #mermaid-gantt-11 {
    background-color: #f3f3f3;
  }
</style>

#### Sequence Diagram

```mermaid
sequenceDiagram
    Alice->>John: Hello John, how are you?
    John-->>Alice: Great!
    Alice-)John: See you later!
```

#### Class Diagram

```mermaid
---
title: Animal example
---
classDiagram
    note "From Duck till Zebra"
    Animal <|-- Duck
    note for Duck "can fly\ncan swim\ncan dive\ncan help in debugging"
    Animal <|-- Fish
    Animal <|-- Zebra
    Animal : +int age
    Animal : +String gender
    Animal: +isMammal()
    Animal: +mate()
    class Duck{
        +String beakColor
        +swim()
        +quack()
    }
    class Fish{
        -int sizeInFeet
        -canEat()
    }
    class Zebra{
        +bool is_wild
        +run()
    }
```

#### State Diagram

```mermaid
---
title: Simple sample
---
stateDiagram-v2
    [*] --> Still
    Still --> [*]

    Still --> Moving
    Moving --> Still
    Moving --> Crash
    Crash --> [*]
```

#### Entity Relationship Diagram

```mermaid
---
title: Order example
---
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE-ITEM : contains
    CUSTOMER }|..|{ DELIVERY-ADDRESS : uses
```

#### Pie Chart

```mermaid
---
config:
  pie:
    textPosition: 0.5
  themeVariables:
    pieOuterStrokeWidth: "5px"
---
pie showData
    title Key elements in Product X
    "Calcium" : 42.96
    "Potassium" : 50.05
    "Magnesium" : 10.01
    "Iron" :  5
```

#### Quadrant Chart

```mermaid
quadrantChart
    title Reach and engagement of campaigns
    x-axis Low Reach --> High Reach
    y-axis Low Engagement --> High Engagement
    quadrant-1 We should expand
    quadrant-2 Need to promote
    quadrant-3 Re-evaluate
    quadrant-4 May be improved
    Campaign A: [0.3, 0.6]
    Campaign B: [0.45, 0.23]
    Campaign C: [0.57, 0.69]
    Campaign D: [0.78, 0.34]
    Campaign E: [0.40, 0.34]
    Campaign F: [0.35, 0.78]
```

#### Requirement Diagram

```mermaid
    requirementDiagram

    requirement test_req {
    id: 1
    text: the test text.
    risk: high
    verifymethod: test
    }

    element test_entity {
    type: simulation
    }

    test_entity - satisfies -> test_req
```

#### GitGraph Diagram

```mermaid
---
title: Example Git diagram
---
gitGraph
   commit
   commit
   branch develop
   checkout develop
   commit
   commit
   checkout main
   merge develop
   commit
   commit
```

#### Timeline Diagram

```mermaid
timeline
    title History of Social Media Platform
    2002 : LinkedIn
    2004 : Facebook
         : Google
    2005 : YouTube
         : Google
    2006 : Twitter
         : Reddit
         : Tumblr
         : MySpace
    2007 : LinkedIn acquired by Microsoft
    2010 : Instagram
    2011 : Snapchat
    2016 : TikTok
    2020 : Clubhouse
    2021 : Facebook rebranded to Meta
    2022 : Twitter acquired by Elon Musk
    2023 : Threads launched by Meta
```

#### Timeline Diagram with rapping of text

```mermaid
timeline
        title England's History Timeline
        section Stone Age
          7600 BC : Britain's oldest known house was built in Orkney, Scotland
          6000 BC : Sea levels rise and Britain becomes an island.<br> The people who live here are hunter-gatherers.
        section Bronze Age
          2300 BC : People arrive from Europe and settle in Britain. <br>They bring farming and metalworking.
                  : New styles of pottery and ways of burying the dead appear.
          2200 BC : The last major building works are completed at Stonehenge.<br> People now bury their dead in stone circles.
                  : The first metal objects are made in Britain.Some other nice things happen. it is a good time to be alive.

```

:::

:::details Task lists
- [ ] Mercury
- [x] Venus
- [x] Earth (Orbit/Moon)
- [x] Mars
- [ ] Jupiter
- [ ] Saturn
- [ ] Uranus
- [ ] Neptune
- [ ] Comet Haley
```markdown
- [ ] Mercury
- [x] Venus
- [x] Earth (Orbit/Moon)
- [x] Mars
- [ ] Jupiter
- [ ] Saturn
- [ ] Uranus
- [ ] Neptune
- [ ] Comet Haley
```
:::

:::details Footnotes
Here is a footnote reference,[^1] and another.[^longnote]

[^1]: Here is the footnote.
[^longnote]: Here's one with multiple lines  
  [HTML](https://en.wikipedia.org/wiki/HTML) Hyper Text Markup Language  
  [W3C](https://www.w3.org/)  World Wide Web Consortium
```markdown
Here is a footnote reference,[^1] and another.[^longnote]

[^1]: Here is the footnote.
[^longnote]: Here's one with multiple lines  
  [HTML](https://en.wikipedia.org/wiki/HTML) Hyper Text Markup Language  
  [W3C](https://www.w3.org/)  World Wide Web Consortium
```
:::

:::details Attributes
Place any HTML-attribute after a block {.text-center}

Here is another focusable block {.text-right #attributes-sample-id tabindex="0"}
```markdown
Place any HTML-attribute after a block {.text-center}

Here is another focusable block {.text-right #attributes-sample-id tabindex="0"}
```
:::

### Custom containers

#### Info Container
::: info 📘 This is an info title
🗲 FYI - so that you know ...  
Here is a [link for you][def]
:::

```markdown
::: info 📘 This is an info title
🗲 FYI - so that you know ...  
Here is a [link for you][def]
:::
```

#### Tip Container
::: tip 📗 This is a tip title
FYI - so that you know ...  
Here is a [link for you][def]
:::

```markdown
::: tip 📗 This is a tip title
FYI - so that you know ...  
Here is a [link for you][def]
:::
```

#### Warning Container
::: warning ⚠️ This is a warning title
**Here be dragons 🦎**  
Here is a [link for you][def]
:::

```markdown
::: warning ⚠️ This is a warning title
**Here be dragons 🦎**  
Here is a [link for you][def]
:::
```
#### Danger Container
::: danger ❗️ This is a danger title
**Attention! you are going to die ...**  
... just kidding! 😉

Here is a [link for you][def]
:::

```markdown
::: danger ❗️ This is a danger title
**Attention! you are going to die ...**  
... just kidding! 😉

Here is a [link for you][def]
:::
```

#### Line Container
::: line 💬 This is a line title
FYI - so that you know ...  
Here is a [link for you][def]
:::

```markdown
::: line 💬 This is a line title
FYI - so that you know ...  
Here is a [link for you][def]
:::
```

#### Details Container
::: details Click on this summary to see the details
Here are some **funny** details.
- Detail 1
- Detail 2
- Detail 3
:::

```markdown
::: details Click on this summary to see the details
Here are some **funny** details.
- Detail 1
- Detail 2
- Detail 3
:::
```

#### Filetree Syntax Type
::: details filetree syntax type example with unicode characters & emojis
```filetree
 🖿 /etc/apache2/  
  ┊
  ├🗁 sites-available
  │ ├🗏 subdomain-one.domain.tld.conf
  │ └🗏 subdomain-two.domain.tld.conf    
  ┊
  ┊
 🖿 /var/www/  
  ┊
  ├🗁 subdomain-one.domain.tld
  │ ├🗁 data  
  │ │ ├🗁 database  
  │ │ ├🗁 extensions  
  │ │ └🟢 uploads  
  │ └🗏 docker-compose.yml  
  ┊
  ├🗁 subdomain-two.domain.tld  
  │ ├🗁 data  
  │ │ ├🗁 database  
  │ │ ├🗁 extensions  
  │ │ └🟢 uploads  
  ┊ └🗏 docker-compose.yml 

╭────────═━┈☀️┈━═────────╮
│   🟢 image uploads.    │
╰────────═━┈🌙┈━═────────╯
```
:::


### Alerts

::: details Alert Info

This is an informational alert. Here is a [link for you][def]
{.alert .alert-info}

```markdown
This is an informational alert. Here is a [link for you][def]
{.alert .alert-info}
```
:::

::: details Alert tip

This is a tip alert. Here is a [link for you][def].{.alert .alert-tip}

```markdown
This is a tip alert. Here is a [link for you][def].{.alert .alert-tip}
```
:::

::: details Alert warning

This is a warning alert. Here is a [link for you][def].{.alert .alert-warning}

```markdown
This is a warning alert.{.alert .alert-warning}
```
:::

::: details Alert danger

This is a danger alert. Here is a [link for you][def].{.alert .alert-danger}

```markdown
This is a danger alert. Here is a [link for you][def].{.alert .alert-danger}
```
:::

### Utility Classes

::: details Font Sizes

| Class | Font Size |
|-------|-----------|
| .fs-s, .fs-sm, .small | 0.875rem |
| .fs-m | 1.25rem |
| .fs-l, .fs-lg | 1.5rem |
| .fs-xl | 2rem |
| .fs-xxl | 2.5rem |


Small Fontsize{.fs-s}

Normal Fontsize

Medium Fontsize{.fs-m}

Large Fontsize{.fs-l}

Extra Large Fontsize{.fs-xl}

Double Extra Large Fontsize{.fs-xxl}

:::

::: details Text

| Class | Description |
|-------|-------------|
| .text-left | Align text to the left |
| .text-center | Align text to the center |
| .text-right | Align text to the right |
| .text-justify | Justify text |
| .text-truncate | Truncate text with ellipsis |
| .text-muted | Muted text color |

---

_Text Alignment Examples:_

**Left aligned** text{.text-left}

**Center aligned** text{.text-center}

**Right aligned** text{.text-right}

**Justified text** - Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi.{.text-justify}

**Truncated text with ellipsis** - Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien. Vestibulum purus quam, scelerisque ut, mollis sed, nonummy id, metus. Nullam accumsan lorem in dui. Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae. In ac dui quis mi consectetuer lacinia.{.text-truncate}

**Muted text** example{.text-muted}

:::

::: details Miscellaneous

```css
.d-block {
  display: block !important;
}

.d-inline-block {
  display: inline-block !important;
}

.d-flex {
  display: flex !important;
}

.d-inline-flex {
  display: inline-flex !important;
}

.d-none, .hidden {
  display: none !important;
}

.justify-content-center {
  justify-content: center !important;
}

.align-items-center {
  align-items: center !important;
}

.mw-800 {
  max-width: 800px !important;
}

.mw-80ch {
  max-width: 80ch !important;
}

.w-100 {
  width: 100% !important;
}

.cp {
  cursor: pointer;
}

/* dark / light mode specific styles */

html[data-theme="dark"] {
  .only-on-dark {
    display: block !important;
  }
  .only-on-light {
    display: none !important;
  }
}

html[data-theme="light"] {
  .only-on-dark {
    display: none !important;
  }
  .only-on-light {
    display: block !important;
  }
}

/* print specific styles */

hr.pbra {
  display: none;
}

@media print {
  hr.pbra {
    display: block;
    border-top: 1px solid #ffffff;
    page-break-after: always;
  }
}

```
:::

### Custom Style Examples

::: tip

#### Columns with unordered lists

- Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.{style="margin-bottom:1em;"}
- Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo.{style="margin-bottom:1em;"}
- Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien. Vestibulum purus quam, scelerisque ut, mollis sed, nonummy id, metus. Nullam accumsan lorem in dui. Cras ultricies mi eu turpis hendrerit fringilla.{style="margin-bottom:1em;"}

{style="column-gap:1em;columns:25ch 3;list-style-type:none;padding-left:0;"}

---

```markdown
- Lorem ipsum dolor sit amet...{style="margin-bottom:1em;"}
- Cum sociis natoque penatibus...{style="margin-bottom:1em;"}
- Duis leo. Sed fringilla mauris...{style="margin-bottom:1em;"}

{style="column-gap:1em;columns:25ch 3;list-style-type:none;padding-left:0;"}
```
:::

## Syntax Highlighting

EasyDoc uses [Prism](https://prismjs.com/) to highlight syntax in code blocks.

#### Supported languages

+ ✅ [Markup (HTML,XML etc.)](#cbe-html){.openIdInClosedDetails}
+ ✅ [CSS, CSS Extras](#cbe-css){.openIdInClosedDetails}
+ ✅ [JavaScript, JS Extras](#cbe-js){.openIdInClosedDetails}
+ ✅ [Apache Configuration](#cbe-apacheconf){.openIdInClosedDetails}
+ ✅ [Bash + Shell](#cbe-shell){.openIdInClosedDetails}
+ ✅ [Batch](#cbe-batch){.openIdInClosedDetails}
+ ✅ [C-like](#cbe-clike){.openIdInClosedDetails}
+ ✅ [Diff](#cbe-diff){.openIdInClosedDetails}
+ ✅ [Docker](#cbe-dockerfile){.openIdInClosedDetails}
+ ✅ [EditorConfig](#cbe-editorconfig){.openIdInClosedDetails}
+ ✅ [Git](#cbe-git){.openIdInClosedDetails}
+ ✅ [GraphQL](#cbe-graphql){.openIdInClosedDetails}
+ ✅ [Ini](#cbe-ini){.openIdInClosedDetails}
+ ✅ [JSON, Web App Mainfest](#cbe-json){.openIdInClosedDetails}
+ ✅ [Less](#cbe-less){.openIdInClosedDetails}
+ ✅ [Markdown](#cbe-markdown){.openIdInClosedDetails}
+ ✅ [MongoDB](#cbe-mongodb){.openIdInClosedDetails}
+ ✅ [Nginx](#cbe-nginx){.openIdInClosedDetails}
+ ✅ [PHP](#cbe-php){.openIdInClosedDetails}
+ ✅ [PHPDoc](#cbe-html){.openIdInClosedDetails}
+ ✅ [PowerShell](#cbe-powershell){.openIdInClosedDetails}
+ ✅ [Pug](#cbe-pug){.openIdInClosedDetails}
+ ✅ [Python](#cbe-python){.openIdInClosedDetails}
+ ✅ [Sass (scss)](#cbe-scss){.openIdInClosedDetails}
+ ✅ [SQL](#cbe-sql){.openIdInClosedDetails}
+ ✅ [TypeScript](#cbe-ts){.openIdInClosedDetails}
+ ✅ [YAML](#cbe-yml){.openIdInClosedDetails}

{style="column-width:25ch;column-gap:1em;list-style-type:none;padding-left:0;"}

#### Plugins

+ ✅ [Line Numbers](#t-line-numbers)
+ ✅ [Line Highlight](#t-line-highlight--linkable-line-numbers)
+ ✅ [Commad Line](#t-commad-line)
+ ✅ [Show Language](#t-show-language)
+ ✅ [Toolbar](#t-toolbar)
+ ✅ [Copy to Clipboard Button](#t-copy-to-clipboard-button)

{style="column-width:25ch;column-gap:1em;list-style-type:none;padding-left:0;"}

To get your own configuration go to: 
[prismjs](https://prismjs.com/download.html)

---

### Prism Plugins

##### Line Numbers

::: details Line Numbers Example
```js {.line-numbers data-start="1000"}
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    const state = {
      global: {
        lastActiveElement: Element | null,
        currentInputIsMouse: false,
        filename: window.location.pathname.substring(window.location.pathname.lastIndexOf('/') + 1),
      },
      nav: {
        isOpen: false,
        ps: pubsub(),
        ignoreClickOutsideClass: ["ignore_click_outside"],
      },
      meta: typeof easydocMeta !== "undefined" ? easydocMeta : false,
      selectedTags: [],
      tagCloud: {
        sort: "name",
        order: "asc",
        tags: [],
      },
      pageCards: [],
    };
    const elMenuToggle = document.querySelector(".burger");
    const elMain = document.querySelector("main");
    const elNavigationDrawer = document.querySelector(".navigation-drawer");
    const elContainer = document.querySelector(".content");
    const toggleBurger = burger();
    // ...
  });
})();
```
Specify the data-start (Number) attribute for line numbers.  
The above example uses ```.line-numbers``` class and ```data-start="1000"```.

```markdown
```js {.line-numbers data-start="1000"}
```
:::

Refer to the manual at [Prism Plugins - Line Numbers](https://prismjs.com/plugins/line-numbers/)

##### Line Highlight & Linkable Line Numbers

::: details Line Highlight Example
```js {.line-numbers data-line="8,24-25"}
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    const state = {
      global: {
        lastActiveElement: Element | null,
        currentInputIsMouse: false,
        filename: window.location.pathname.substring(window.location.pathname.lastIndexOf('/') + 1),
      },
      nav: {
        isOpen: false,
        ps: pubsub(),
        ignoreClickOutsideClass: ["ignore_click_outside"],
      },
      meta: typeof easydocMeta !== "undefined" ? easydocMeta : false,
      selectedTags: [],
      tagCloud: {
        sort: "name",
        order: "asc",
        tags: [],
      },
      pageCards: [],
    };
    const elMenuToggle = document.querySelector(".burger");
    const elMain = document.querySelector("main");
    const elNavigationDrawer = document.querySelector(".navigation-drawer");
    const elContainer = document.querySelector(".content");
    const toggleBurger = burger();
    // ...
  });
})();
```
Specify the data-line attribute to highlight lines.  
The above example uses ```data-line="8,24-25"```.

```markdown
```js {.line-numbers data-line="8,24-25"}
```
:::

::: details Linkable Line Numbers
```js {.line-numbers .linkable-line-numbers}
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    const state = {
      global: {
        lastActiveElement: Element | null,
        currentInputIsMouse: false,
        filename: window.location.pathname.substring(window.location.pathname.lastIndexOf('/') + 1),
      },
      nav: {
        isOpen: false,
        ps: pubsub(),
        ignoreClickOutsideClass: ["ignore_click_outside"],
      },
      meta: typeof easydocMeta !== "undefined" ? easydocMeta : false,
      selectedTags: [],
      tagCloud: {
        sort: "name",
        order: "asc",
        tags: [],
      },
      pageCards: [],
    };
    const elMenuToggle = document.querySelector(".burger");
    const elMain = document.querySelector("main");
    const elNavigationDrawer = document.querySelector(".navigation-drawer");
    const elContainer = document.querySelector(".content");
    const toggleBurger = burger();
    // ...
  });
})();
```
Add class ```.linkable-line-numbers``` to make lines selectable.

```markdown
```js {.line-numbers .linkable-line-numbers}
```

⚠️ You may **not** want to use ```.linkable-line-numbers``` together with ```data-line``` attribute, as the linked line marker will overwrite the highlighted marker, when the line is clicked. {.custom-container .warning style="padding:1em;"}

---
:::

Refer to the manual at [Prism Plugins - Line Highlight](https://prismjs.com/plugins/line-highlight/)

##### Commad Line

::: details Command Line Example
```sh {.command-line data-user="root" data-host="someserver.tld" data-output="4"}
apt-get update
apt-get upgrade
apt-get --assume-yes install curl vim mc htop imagemagick git nodejs npm
... some output from last command
```
Add class ```.command-line``` to code block.  
You may specify ```data-user```and ```data-host``` as well as the lines for the output with the ```data-output``` attribute.

```markdown
```sh {.command-line data-user="root" data-host="someserver.tld" data-output="4"}
```
:::

Refer to the manual at [Prism Plugins - Commad Line](https://prismjs.com/plugins/command-line/)

##### Show Language

Refer to the manual at [Prism Plugins - Show Language](https://prismjs.com/plugins/show-language/)

##### Toolbar

Refer to the manual at [Prism Plugins - Toolbar](https://prismjs.com/plugins/toolbar/)

##### Copy to Clipboard Button

Refer to the manual at [Prism Plugins - Copy to Clipboard Button](https://prismjs.com/plugins/copy-to-clipboard)

---

### Syntax Highlighting Examples

You can also look up [Examples at Prism](https://prismjs.com/examples.html)

::: details HTML {.closeOnLoad data-open="true"}
```html  {.line-numbers .linkable-line-numbers #cbe-html}
<!DOCTYPE html>
<html lang="en">
  <head>
	<meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>My Title</title>
	<style>
    @media print {
      p { color: red !important; }
		}
	</style>
</head>
<body>
	<h1>My Heading</h1>
	<script>
    if (document) {
      console.log('foo');
	}
	</script>
</body>
</html>
```
:::

::: details CSS {.closeOnLoad data-open="true"}
```css  {.line-numbers .linkable-line-numbers #cbe-css}
body, html {
  padding: 0;
  margin: 0;
  background-color: #000;
}

*, *:before, *:after {
  box-sizing: border-box;
}

a, article, aside, blockquote, body, code, dd, div, dl, dt, fieldset,
figcaption, figure, footer, form, h1, h2, h3, h4, h5, h6, header, legend, li,
main, nav, ol, p, pre, section, table, td, textarea, th, tr, ul {
  box-sizing: border-box;
}

hr {
  border-top-color: hsla(0,0%,100%,.1)
}

table {
  border-collapse: collapse;
}

tr:nth-child(2n) {
  background-color: rgb(32, 34, 35);
}

@media (min-width: 480px) {
  .content {
    padding: 2rem 2.5rem 1rem;
  }
  .mtime {
    padding: 0.7rem 2.5rem 0;
  }
}
```
:::

::: details JavaScript {.closeOnLoad data-open="true"}
```js  {.line-numbers .linkable-line-numbers #cbe-js}
"use strict";

const path = require("path");
const fs = require("fs");
const pug = require("pug");
const fm = require("front-matter");

const md = require("markdown-it")({
  html: true,
  linkify: true,
  typographer: true,
});
md.use(require("markdown-it-deflist"));
md.use(require("markdown-it-container"), "tip");

const docsDir = path.join(__dirname, "docs");
const templateDir = path.join(__dirname, "templates");
const layout = path.join(templateDir, "layout.pug");
const distDir = path.join(__dirname, "www");
const rgxExt = /\.(?:md)$/;
const outExt = ".html";

// iterate over files
fs.readdir(docsDir, (err, files) => {
  if (err) {
    return console.log("Unable to scan directory: " + err);
  }
  files.forEach((file) => {
    let fmData = fm(fs.readFileSync(path.join(docsDir, file), "utf-8"));
    let stats = fs.statSync(path.join(docsDir, file));
    const page = pug.renderFile(layout, {
      content: md.render(fmData.body),
      attributes: {
        title: fmData.attributes.title
          ? fmData.attributes.title
          : "Documentation",
        lang: fmData.attributes.lang ? fmData.attributes.lang : "en",
        mtime: stats.mtime,
      },
    });
    fs.writeFileSync(path.join(distDir, file.replace(rgxExt, outExt)), page);
  });
});
```
:::

::: details Apache Configuration {.closeOnLoad data-open="true"}
```apacheconf {.line-numbers .linkable-line-numbers #cbe-apacheconf}
<VirtualHost *:80>
    ServerAdmin webmaster@localhost
    ServerName subdomain.domain.tld
    Redirect permanent / https://subdomain.domain.tld/
    ErrorLog ${APACHE_LOG_DIR}/subdomain.domain.tld.error.log
    CustomLog ${APACHE_LOG_DIR}/subdomain.domain.tld.access.log combined
</VirtualHost>
<IfModule mod_ssl.c>
    <VirtualHost *:443>
        ServerAdmin webmaster@localhost
        ServerName subdomain.domain.tld
        DocumentRoot /var/www/html

        SSLEngine on
        SSLProtocol All -SSLv2 -SSLv3 -TLSv1 -TLSv1.1
        SSLCipherSuite ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-ECDSA-AES128-SHA:ECDHE-ECDSA-AES256-SHA:ECDHE-ECDSA-AES128-SHA256:ECDHE-ECDSA-AES256-SHA384:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-RSA-AES256-GCM-SHA384:ECDHE-RSA-AES128-SHA:ECDHE-RSA-AES256-SHA:ECDHE-RSA-AES128-SHA256:ECDHE-RSA-AES256-SHA384:DHE-RSA-AES128-GCM-SHA256:DHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES128-SHA:DHE-RSA-AES256-SHA:DHE-RSA-AES128-SHA256:DHE-RSA-AES256-SHA256
        SSLHonorCipherOrder on
        SSLOptions +StrictRequire
        SSLCertificateKeyFile /etc/letsencrypt/live/subdomain.domain.tld/privkey.pem
        SSLCertificateFile  /etc/letsencrypt/live/subdomain.domain.tld/fullchain.pem

        Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
        Header set Access-Control-Allow-Origin "*"
        Protocols h2 http/1.1

        ProxyPass /.well-known/acme-challenge !

        ProxyPass /phpmyadmin/  http://localhost:8080/
        ProxyPassReverse /phpmyadmin/ http://localhost:8080/

        ProxyPass /  http://localhost:8055/
        ProxyPassReverse / http://localhost:8055/

        ErrorLog ${APACHE_LOG_DIR}/subdomain.domain.tld.error.log
        CustomLog ${APACHE_LOG_DIR}/subdomain.domain.tld.access.log combined

        <FilesMatch "\.(phtml|php)$">
            SSLOptions +StdEnvVars
        </FilesMatch>

    </VirtualHost>
</IfModule>
```
:::

::: details Bash / Shell {.closeOnLoad data-open="true"}
```shell  {.line-numbers .linkable-line-numbers #cbe-shell}
apt get update
apt get upgrade
cd /etc/apache2/sites-available
ls -la
vim ./000-default-ssl.conf
```
:::

::: details Batch {.closeOnLoad data-open="true"}
```batch  {.line-numbers .linkable-line-numbers #cbe-batch}
@ECHO OFF
IF NOT "%~1"=="" GOTO Syntax
 
:: Check for WinPE first, as WMI might not be available in WinPE
REG.EXE Query HKLM\SYSTEM\ControlSet001\Control\MiniNT >NUL 2>&1
IF NOT ERRORLEVEL 1 (
	ECHO Windows PE
	EXIT /B 3
)
 
:: Check for "regular" boot state
WMIC.EXE Path Win32_ComputerSystem Get BootupState | FIND.EXE "Normal boot" >NUL
IF NOT ERRORLEVEL 1 (
	ECHO Normal
	EXIT /B 0
)
 
WMIC.EXE Path Win32_ComputerSystem Get BootupState | FIND.EXE "Fail-safe boot" >NUL
IF NOT ERRORLEVEL 1 (
	ECHO Safe mode
	EXIT /B 1
)
 
WMIC.EXE Path Win32_ComputerSystem Get BootupState | FIND.EXE "Fail-safe with network boot" >NUL
IF NOT ERRORLEVEL 1 (
	ECHO Safe mode with network
	EXIT /B 2
)
 
ECHO Unknown
EXIT /B -1
 
 
:Syntax
ECHO.
ECHO BootState.bat,  Version 1.04
ECHO Show Windows' boot state
ECHO.
ECHO Usage:    BootState.bat
ECHO.
ECHO Notes:    Boot state is returned as string and as "errorlevel" ^(return code^):
ECHO               "Normal"                    ^(errorlevel = 0^)
ECHO               "Safe mode"                 ^(errorlevel = 1^)
ECHO               "Safe mode with network"    ^(errorlevel = 2^)
ECHO               "Windows PE"                ^(errorlevel = 3^)
ECHO           In case of ^(command line^) errors, the errorlevel will be -1.
EXIT /B -1
```
:::

::: details C-like {.closeOnLoad data-open="true"}
```clike  {.line-numbers .linkable-line-numbers #cbe-clike}
int factorialSafe(int n) {
    int result = 1;
    if(n<0)
        return -1;
    for (int i = 1; i <= n; ++i)
        result *= i;
    return result;
}
```
:::

::: details Diff {.closeOnLoad data-open="true"}
```diff  {.line-numbers .linkable-line-numbers #cbe-diff}
diff --git a/docs/www/css/style.css b/docs/www/css/style.css
index a0b00ff..d4a3c3e 100644
--- a/docs/www/css/style.css
+++ b/docs/www/css/style.css
@@ -15,12 +15,36 @@ body {
     box-sizing: border-box;
 }
 
-a, article, aside, blockquote, body, code, dd, div, dl, dt, fieldset, figcaption, figure, footer, form, h1, h2, h3, h4, h5, h6, header, legend, li, main, nav, ol, p, pre, section, table, td, textarea, th, tr, ul {
+a, article, aside, blockquote, body, code, dd, div, dl, dt, fieldset,
+figcaption, figure, footer, form, h1, h2, h3, h4, h5, h6, header, legend, li,
+main, nav, ol, p, pre, section, table, td, textarea, th, tr, ul {
     box-sizing: border-box;
 }
 
 hr {
-    border-top-color: hsla(0,0%,100%,.1)
+    border: none;
+    border-top: 1px solid #666;
+}
+
+table {
+    border-collapse: collapse;
+}
+
+tr:nth-child(2n) {
+    background-color: rgb(32, 34, 35);
+}
+
+tr:hover {
+    background-color: rgb(44, 47, 48);
+}
+
+th, td {
+    text-align: left;
+    border: 1px solid rgb(59, 62, 64);
+    padding: 0.5rem;
+}
+th {
+    background-color: #24292d;
 }
 
 dt {
@@ -35,9 +59,11 @@ a code {
     color: #2196f3;
 }
 
+
+/* layout */
+
 .page {
     display: block;
-    /* padding-bottom: 2rem; */
 }
 .mtime {
     max-width: 1200px;
@@ -70,9 +96,13 @@ a code {
 }
 
 .content img {
-    max-width: 100%
+    max-width: 100%;
+    border-radius: 6px;
 }
 
+
+/* code blocks */
+
 .content pre[class*=language-] {
     border-radius: 6px;
     padding-top: 2.5rem;
```
:::

::: details Docker {.closeOnLoad data-open="true"}
```dockerfile  {.line-numbers .linkable-line-numbers #cbe-dockerfile}
FROM ubuntu:20.04

ENV APACHE_RUN_USER     www-data
ENV APACHE_RUN_GROUP    www-data
ENV APACHE_LOG_DIR      /var/log/apache2
ENV APACHE_PID_FILE     /var/run/apache2.pid
ENV APACHE_RUN_DIR      /var/run/apache2
ENV APACHE_LOCK_DIR     /var/lock/apache2
ENV APACHE_LOG_DIR      /var/log/apache2

ENV CA_PROVIDENCE_VERSION=1.7.13
ENV CA_PROVIDENCE_DIR=/var/www/providence
ENV CA_PAWTUCKET_VERSION=1.7.13
ENV CA_PAWTUCKET_DIR=/var/www

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y apache2 \
	curl \
	wget \
	zip \
	php7.4 \
	php7.4-curl \
	php7.4-gd \
	php7.4-xml \
	php7.4-zip \
	php-mysql \
	php-ldap \
	libapache2-mod-php7.4 \
	mysql-client \
	ffmpeg \
	ghostscript \
	imagemagick \
	libreoffice

#GMAGICK
RUN apt-get install -y php-pear php7.4-dev graphicsmagick libgraphicsmagick1-dev \
	&& pecl install gmagick-2.0.4RC1

# https://github.com/collectiveaccess/providence/archive/refs/tags/$CA_PROVIDENCE_VERSION.gz
RUN curl -SsL https://github.com/collectiveaccess/providence/archive/refs/tags/$CA_PROVIDENCE_VERSION.tar.gz | tar -C /var/www/ -xzf -
RUN mv /var/www/providence-$CA_PROVIDENCE_VERSION /var/www/providence
RUN cd $CA_PROVIDENCE_DIR && cp setup.php-dist setup.php

RUN curl -SsL https://github.com/collectiveaccess/pawtucket2/archive/refs/tags/$CA_PAWTUCKET_VERSION.tar.gz | tar -C /var/www/ -xzf -
RUN mv $CA_PAWTUCKET_DIR/pawtucket2-$CA_PAWTUCKET_VERSION/* /var/www
RUN cd $CA_PAWTUCKET_DIR && cp setup.php-dist setup.php

RUN sed -i "s@DocumentRoot \/var\/www\/html@DocumentRoot \/var\/www@g" /etc/apache2/sites-available/000-default.conf
RUN rm -rf /var/www/html
RUN ln -s /$CA_PROVIDENCE_DIR/media /$CA_PAWTUCKET_DIR/media

RUN chown -R www-data:www-data /var/www

# Create a backup of the default conf files in case directory is mounted
RUN mkdir -p /var/ca/providence/conf
RUN cp -r /$CA_PROVIDENCE_DIR/app/conf/* /var/ca/providence/conf

# Copy our local files
COPY php.ini /etc/php/7.4/apache2/php.ini
COPY entrypoint.sh /entrypoint.sh
RUN chmod 777 /entrypoint.sh

# Run apcache from entrypoint.sh
ENTRYPOINT ["/entrypoint.sh"]
CMD [ "/usr/sbin/apache2", "-DFOREGROUND" ]
```
:::

::: details EditorConfig {.closeOnLoad data-open="true"}
```editorconfig  {.line-numbers .linkable-line-numbers #cbe-editorconfig}
# EditorConfig is awesome: https://EditorConfig.org

# top-most EditorConfig file
root = true

# Unix-style newlines with a newline ending every file
[*]
end_of_line = lf
insert_final_newline = true

# Matches multiple files with brace expansion notation
# Set default charset
[*.{js,py}]
charset = utf-8

# 4 space indentation
[*.py]
indent_style = space
indent_size = 4

# Tab indentation (no size specified)
[Makefile]
indent_style = tab

# Indentation override for all JS under lib directory
[lib/**.js]
indent_style = space
indent_size = 2

# Matches the exact files either package.json or .travis.yml
[{package.json,.travis.yml}]
indent_style = space
indent_size = 2
```
:::

::: details Git {.closeOnLoad data-open="true"}
```git  {.line-numbers .linkable-line-numbers #cbe-git}
$ git diff
diff --git file.txt file.txt
index 6214953..1d54a52 100644
--- file.txt
+++ file.txt
@@ -1 +1,2 @@
-Here's my tetx file
+Here's my text file
+And this is the second line
```
:::

::: details GrapQL {.closeOnLoad data-open="true"}
```graphql  {.line-numbers .linkable-line-numbers #cbe-graphql}
query withFragments {
  user(id: 4) {
    friends(first: 10) {
      ...friendFields
    }
    mutualFriends(first: 10) {
      ...friendFields
    }
  }
}

fragment friendFields on User {
  id
  name
  profilePic(size: 50)
}
```
:::

::: details INI {.closeOnLoad data-open="true"}
```ini  {.line-numbers .linkable-line-numbers #cbe-ini}
# Automatically generated for Debian scripts. DO NOT TOUCH!
[client]
host     = localhost
user     = root
password = <YOUR MYSQL ROOT PASSWORD>
socket   = /var/run/mysqld/mysqld.sock
[mysql_upgrade]
host     = localhost
user     = root
password = <YOUR MYSQL ROOT PASSWORD>
socket   = /var/run/mysqld/mysqld.sock
basedir  = /usr
```
:::

::: details JSON {.closeOnLoad data-open="true"}
```json  {.line-numbers .linkable-line-numbers #cbe-json}
{
  "firstName": "John",
  "lastName": "Smith",
  "age": 25,
  "categories": [
    {
      "id": 19,
      "category": "Venue",
      "comment": null,
      "pivot": {
        "address_id": 6213,
        "category_id": 19,
        "updated_by": 34,
        "created_by": 34,
        "created_at": "2004-03-10T15:18:27.000000Z",
        "updated_at": "2004-03-10T15:18:27.000000Z"
      }
    }
  ],
}
```
:::

::: details Less {.closeOnLoad data-open="true"}
```less  {.line-numbers .linkable-line-numbers #cbe-less}
.foo (@bg: #f5f5f5, @color: #900) {
  background: @bg;
  color: @color;
}
.bar {
  .foo();
}
.class1 {
  .mixin(@margin: 20px; @color: #33acfe);
}
.class2 {
  .mixin(#efca44; @padding: 40px);
}
@mySelector: banner;
.@{mySelector} {
  font-weight: bold;
}
@property: color;
.widget {
  @{property}: #0ee;
  background-@{property}: #999;
}
```
:::

::: details Markdown {.closeOnLoad data-open="true"}
```markdown  {.line-numbers .linkable-line-numbers #cbe-markdown}
Title 1
==

Title 2
-------

# Title 1 {.text-center}
## Title 2
### Title 3
#### Title 4
##### Title 5
###### Title 6

- listitem 1
- listitem 2
- listitem 3

```
:::

::: details MongoDB {.closeOnLoad data-open="true"}
```mongodb  {.line-numbers .linkable-line-numbers #cbe-mongodb}
{
	'_id': ObjectId('5ec72ffe00316be87cab3927'),
	'code': Code('function () { return 22; }'),
	'binary': BinData(1, '232sa3d323sd232a32sda3s2d3a2s1d23s21d3sa'),
	'dbref': DBRef('namespace', ObjectId('5ec72f4200316be87cab3926'), 'db'),
	'timestamp': Timestamp(0, 0),
	'long': NumberLong(9223372036854775807),
	'decimal': NumberDecimal('1000.55'),
	'integer': 100,
	'maxkey': MaxKey(),
	'minkey': MinKey(),
	'isodate': ISODate('2012-01-01T00:00:00.000Z'),
	'regexp': RegExp('prism(js)?', 'i'),
	'string': 'Hello World',
	'numberArray': [1, 2, 3],
	'stringArray': ['1','2','3'],
	'randomKey': null,
	'object': { 'a': 1, 'b': 2 },
	'max_key2': MaxKey(),
	'number': 1234,
	'invalid-key': 123,
	noQuotesKey: 'value',
}
db.users.find({
	_id: { $nin: ObjectId('5ec72ffe00316be87cab3927') },
	age: { $gte: 18, $lte: 99 },
	field: { $exists: true }
})
```
:::

::: details Nginx {.closeOnLoad data-open="true"}
```nginx  {.line-numbers .linkable-line-numbers #cbe-nginx}
server { # simple reverse-proxy
  listen       80;
  server_name  domain2.com www.domain2.com;
  access_log   logs/domain2.access.log  main;
  
  # serve static files
  
  location ~ ^/(images|javascript|js|css|flash|media|static)/  {
    root    /var/www/virtual/big.server.com/htdocs;
    expires 30d;
  }

  # pass requests for dynamic content to rails/turbogears/zope, et al
  location / {
    proxy_pass      http://127.0.0.1:8080;
  }
}
```
:::

::: details PHP {.closeOnLoad data-open="true"}
```php  {.line-numbers .linkable-line-numbers #cbe-php}
declare(strict_types=1);
/*
 * This file is part of the Gws package.
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

namespace Gws\Image;

use Gws\System\Msg;

/**
 * Image Compressor
 *
 * @author Viktor Grandgeorg <viktor@grandgeorg.de>
 */
class Compressor
{
    use Msg;

    protected $sysconf;
    protected $logger;
    protected $conf;
    protected $cFormat;
    protected $mandatories = [
        'input_dir',
        'output_dir',
        'resize',
        'jpeg_recompress'
    ];
    protected $ext = array('jpg', 'jpeg');

    public function __construct($sysconf, $logger, $conf)
    {
        $this->sysconf = $sysconf;
        $this->logger = $logger;
        $this->conf = $conf;
    }

    public function run(): int
    {
        foreach ($this->conf->get('formats') as $format) {
            if ($this->validateFormat($format) &&
                $this->validateDir($format['input_dir']) &&
                $this->validateDir($format['output_dir'], true))
            {
                $this->cFormat = array_merge(
                    $this->defaults,
                    $format,
                    [
                        'input_dir_realpath' => realpath($format['input_dir']),
                        'output_dir_realpath' => realpath($format['output_dir'])
                    ]
                );
                $this->filterJrcMethod();
                $this->dispatchImages();
            } else {
                return 1;        
            }
        }
        return 0;
    }

    protected function validateFormat(array $format): bool
    {
        foreach ($this->mandatories as $mandatory) {
            if (!array_key_exists($mandatory, $format)) {
                $this->msg(
                    sprintf($this->sysconf->get('msg'), $mandatory) . "\n", 
                    'all', 'debug', $format
                );
                return false;
            }
        }
        return true;
    }

    // ...
}
```
:::

::: details PHPDoc {.closeOnLoad data-open="true"}
```phpdoc  {.line-numbers .linkable-line-numbers #cbe-phpdoc}
/** @var \DateTime[] An array of DateTime objects. */
/** @var string[] An array of string objects. */
/** @var callable[] An array of with callable functions or methods. */

/** @var \ArrayObject|\DateTime[] */
$dates = array()

/**
 * @param bool|\DateTime $foo the first argument
 * @return string|null
 */
function bar($foo) { ... }
```
:::

::: details PowerShell {.closeOnLoad data-open="true"}
```powershell  {.line-numbers .linkable-line-numbers #cbe-powershell}
Function SayHello([string]$name) {
    Write-Host "Hello, $name."
}
$Names = @("Bob", "Alice")

$Names | ForEach {
    SayHello $_
}
```
:::

::: details Pug {.closeOnLoad data-open="true"}
```pug  {.line-numbers .linkable-line-numbers #cbe-pug}
doctype html
html(lang=attributes.lang)
  head
    title=attributes.title
    meta(charset="UTF-8")
    meta(name="viewport" content="width=device-width, initial-scale=1.0")
    link(rel='stylesheet' href='assets/css/style.min.css')
    link(rel="stylesheet" href="assets/css/prism.min.css")
    script(src="assets/js/clipboard.min.js")
    script(src="assets/js/prism.js")
    script(src="assets/js/raphael.min.js")
    script(src="assets/js/flowchart.min.js")
    script(src="assets/js/app.min.js")
    script(src="meta.js")
  body
    if !attributes.disableNavigationBar
      .navbar
        if !attributes.disableBrand
          a.navbar__brand(href=attributes.brandURL)
            if attributes.brandName
              span.brand #{attributes.brandName}
            if attributes.brandSecondary
              span.brand-second #{attributes.brandSecondary}
        .navbar__controls
          if !attributes.disableTagNavigator
            button.btn-tag-nav.navitem#open-tag-navigation(aria-label="open tag navigation" title="open tag navigation" role="button")
              span.navitem-title #{t.tagNav}
          if !attributes.disableBurger
            button.burger(aria-expanded="false" aria-label="navigation menu")
              span.burger__line.burger__line-1(aria-hidden="true" focusable="false")
              span.burger__line.burger__line-2(aria-hidden="true" focusable="false")
              span.burger__line.burger__line-3(aria-hidden="true" focusable="false")
      if !attributes.disableBurger
        nav.navigation-drawer(aria-label="Main menu")
          if !attributes.disableToc
            h3.nav-title.text-center #{t.toc}
            .toc !{toc}
          if !attributes.disableSiteNav
            .sitenav !{sitenav}

    main.page
      .mtime #{t.mtime} #{attributes.mtime}
      .content !{content}
      .footer
        if !attributes.disableBrand
          a(href=attributes.brandURL class="brand-link")
            if attributes.brandName
              span.brand #{attributes.brandName}
            if attributes.brandSecondary
              span.brand-second #{attributes.brandSecondary}
```
:::

::: details Python {.closeOnLoad data-open="true"}
```python  {.line-numbers .linkable-line-numbers #cbe-python}
from itertools import (accumulate, chain)
from operator import mul

# factorials :: [Integer]
def factorials(n):
    return list(
        accumulate(chain([1], range(1, 1 + n)), mul)
    )

print(factorials(5))
 
# -> [1, 1, 2, 6, 24, 120]
```
:::

::: details Sass (scss) {.closeOnLoad data-open="true"}
```scss  {.line-numbers .linkable-line-numbers #cbe-scss}
@mixin scrollbars($size, $foreground-color,  $foreground-color-hover, $background-color, $border-radius, $border-width) {

  // For Google Chrome
  &::-webkit-scrollbar {
    width: $size;
  }

  &::-webkit-scrollbar-thumb {
    background-color: $foreground-color;
    border-radius: $border-radius;
    border: $border-width solid $background-color
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: $foreground-color-hover;
  }

  &::-webkit-scrollbar-track {
    background-color: $background-color;
  }

  // For Internet Explorer
  & {
    scrollbar-face-color: $foreground-color;
    scrollbar-track-color: $background-color;
  }

  // For FireFox
  & {
    scrollbar-color: $foreground-color $background-color;
    @if $size < 10px {
      scrollbar-width: thin;
    } @else {
      scrollbar-width: auto;
    }
  }
}

$navbar-height: 41px;

.navigation-drawer {
  position: fixed;
  top: $navbar-height;
  right: 0;
  bottom: 0;
  width: 100vw;
  max-width: 414px;
  overflow-y: auto;
  display: none;
  flex-direction: column;
  justify-content: space-between;
  transition: transform .5s ease-out;
  transform: translateX(100%);
  background-color: var(--clr-base-d600);
  border-left: 1px solid var(--clr-base-d400);
  @include scrollbars(6px, #555, #666, #070f17, 3px, 0px);
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    li {
      margin-bottom: 0.5rem;
      a {
        display: inline-block;
        width: 100%;
        color: var(--clr-base-l250);
        background-color: var(--clr-base-d400);
        border-radius: 6px;
        border: 1px solid var(--clr-base-d300);
        &:hover, &.active:hover {
          background-color: var(--clr-base);
          border-color: var(--clr-base-l100);
          color: var(--clr-base-l500);
        }
        &:active {
          background-color: var(--clr-base);
          color: var(--clr-base-l500);
        }
        &.active, &.router-link-active {
          background-color: var(--clr-base-d200);
          border: 1px solid var(--clr-base-d100);
          color: var(--clr-base-l250-inv);
        }
      }
    }
  }
}
```
:::

::: details SQL {.closeOnLoad data-open="true"}
```sql  {.line-numbers .linkable-line-numbers #cbe-sql}
SELECT `user` AS `usr`, `host`, `password`, `plugin` FROM mysql.user;
UPDATE mysql.user SET plugin='' WHERE user='root';
FLUSH PRIVILEGES;
```
:::

::: details TypeScript {.closeOnLoad data-open="true"}
```ts  {.line-numbers .linkable-line-numbers #cbe-ts}
import {
  Ref,
  UnwrapRef,
  ComputedRef,
  WritableComputedOptions,
  DebuggerOptions,
  WritableComputedRef
} from '@vue/runtime-dom'

declare const RefType: unique symbol

declare const enum RefTypes {
  Ref = 1,
  ComputedRef = 2,
  WritableComputedRef = 3
}

type RefValue<T> = T extends null | undefined
  ? T
  : T & { [RefType]?: RefTypes.Ref }

type ComputedRefValue<T> = T extends null | undefined
  ? T
  : T & { [RefType]?: RefTypes.ComputedRef }

type WritableComputedRefValue<T> = T extends null | undefined
  ? T
  : T & { [RefType]?: RefTypes.WritableComputedRef }

type NormalObject<T extends object> = T & { [RefType]?: never }

/**
 * Vue ref transform macro for binding refs as reactive variables.
 */
declare function _$<T>(arg: ComputedRef<T>): ComputedRefValue<T>
declare function _$<T>(arg: WritableComputedRef<T>): WritableComputedRefValue<T>
declare function _$<T>(arg: Ref<T>): RefValue<T>
declare function _$<T extends object>(arg?: T): DestructureRefs<T>

type DestructureRefs<T extends object> = {
  [K in keyof T]: T[K] extends ComputedRef<infer V>
    ? ComputedRefValue<V>
    : T[K] extends WritableComputedRef<infer V>
    ? WritableComputedRefValue<V>
    : T[K] extends Ref<infer V>
    ? RefValue<V>
    : T[K]
}
```
:::

::: details YAML {.closeOnLoad data-open="true"}
```yml  {.line-numbers .linkable-line-numbers #cbe-yml}
version: '3.8'

services:
  server:
    image: gitea/gitea:1.15.6
    restart: always
    container_name: gitea
    environment:
      USER_UID: "${USER_UID}"
      USER_GID: "${USER_GID}"
      GITEA__database__DB_TYPE: mysql
      GITEA__database__HOST: db:3306
      GITEA__database__NAME: "${MYSQL_DATABASE}"
      GITEA__database__USER: "${MYSQL_USER}"
      GITEA__database__PASSWD: "${MYSQL_PASSWORD}"
    networks:
      - gitea
    volumes:
      - ./gitea:/data
      - /etc/timezone:/etc/timezone:ro
      - /etc/localtime:/etc/localtime:ro
      - /home/git/.ssh/:/data/git/.ssh
    ports:
      - "3000:3000"
      - "127.0.0.1:2222:22"
    depends_on:
      - db
  db:
    image: "mariadb:${MARIADB_VERSION}"
    restart: always
    cap_add:
      - SYS_NICE
    networks:
      - gitea
    volumes:
      - "./mysql:${MARIADB_DATA_DIR}"
    environment:
      MYSQL_ROOT_PASSWORD: "${MYSQL_ROOT_PASSWORD}"
      MYSQL_USER: "${MYSQL_USER}"
      MYSQL_PASSWORD: "${MYSQL_PASSWORD}"
      MYSQL_DATABASE: "${MYSQL_DATABASE}"
networks:
  gitea:
    external: false
```
:::

---

### Icons

Here you find a curated list of unicode icon characters and emojis you may find usefull.

::: details emojis in body

#### files
📄 📝 📑 📜 📃 🧾 {.fs-xl}

#### folder
📁 📂 🗂️ {.fs-xl}

#### hands
✋ 👈 👉 👆 👇 ☝️ 👍 👎  
✋🏻 👈🏻 👉🏻 👆🏻 👇🏻 ☝🏻 👍🏻 👎🏻  
✋🏼 👈🏼 👉🏼 👆🏼 👇🏼 ☝🏼 👍🏼 👎🏼  
✋🏽 👈🏽 👉🏽 👆🏽 👇🏽 ☝🏽 👍🏽 👎🏽  
✋🏾 👈🏾 👉🏾 👆🏾 👇🏾 ☝🏾 👍🏾 👎🏾  
✋🏿 👈🏿 👉🏿 👆🏿 👇🏿 ☝🏿 👍🏿 👎🏿 {.fs-xl}

#### user
👩‍💼 👨‍💼 👩 🧑 👱‍♂️ 👩‍🦳  
👩🏻‍💼 👨🏻‍💼 👩🏻 🧑🏻 👱🏻 👩🏻‍🦳  
👩🏼‍💼 👨🏼‍💼 👩🏼 🧑🏼 👱🏼 👩🏼‍🦳  
👩🏽‍💼 👨🏽‍💼 👩🏽 🧑🏽 👱🏽‍♂️ 👩🏽‍🦳  
👩🏾‍💼 👨🏾‍💼 👩🏾 🧑🏾 👱🏾‍♂️ 👩🏾‍🦳  
👩🏿‍💼 👨🏿‍💼 👩🏿 🧑🏿 👱🏿‍♂️ 👩🏿‍🦳  
👤 👥 {.fs-xl}

#### computer
🖥️ 💻  
👩‍💻 👨‍💻 🧑‍💻  
👩🏻‍💻 👨🏻‍💻 🧑🏻‍💻  
👩🏼‍💻 👨🏼‍💻 🧑🏼‍💻  
👩🏽‍💻 👨🏽‍💻 🧑🏽‍💻  
👩🏾‍💻 👨🏾‍💻 🧑🏾‍💻  
👩🏿‍💻 👨🏿‍💻 🧑🏿‍💻 {.fs-xl}

#### phone
📱 📲 📞 ☎️  {.fs-xl}

#### symbols
❌ ⭕️ 🛑 ⛔️ 📛 💯 💢 ♨️  
⚠️ ☢️ ☣️  
❗️ ❕ ❓ ❔ ‼️ ⁉️  
➕ ➖ ✖️  
❎ ✳️ ❇️ ✴️  
🔀 🔁 🔂 🔃 🔄  
⏩ ⏪ ⏫ ⏬  
🔼 🔽  {.fs-xl}

#### checkmarks
✔️ ✅ ☑️  {.fs-xl}

#### speach & bubbles
📣 📢 💬 🗨️ 💭 🗯️ 👁‍🗨 👁️  {.fs-xl}

#### primitives
🔘 🔴 🟠 🟡 🟢 🔵 🟣 ⚫️ ⚪️ 🟤  
🟥 🟧 🟨 🟩 🟦 🟪 ⬛️ ⬜️ 🟫  
🔺 🔻  
🔸 🔹 🔶 🔷  
🔳 🔲 ▪️ ▫️ ◾️ ◽️ ◼️ ◻️ {.fs-xl}

#### traffic
🚧 🚦 🚥  {.fs-xl}

#### time & navigation
🧭 ⏱ ⏲ ⌛️ ⏳  {.fs-xl}

#### electricity
🔋 🔌  {.fs-xl}

#### mechanics
🧰 🔧 🔨 🛠️ ⚙️ 🧲 🗜️  {.fs-xl}

#### weapon
🔫 💣 🧨  {.fs-xl}

#### test
💊 🩸 🧬 🧫 🧪 ⚗️ 🌡️  {.fs-xl}

#### security
🔑 🗝️ 🔏 🔐 🔒 🔓  {.fs-xl}

#### search
🔍 🔎 {.fs-xl}

#### office
🗑 🗃️ 📋 📥 📤 📦  {.fs-xl}

#### mail
🧧 ✉️ 📩 📨 📧 
📪 📫 📬 📭 📮 📯 {.fs-xl}

#### tag
🔖🏷️ {.fs-xl}

#### books
📓 📔 📒 📕 📗 📘 📙 📚 📖 🗒️ {.fs-xl}

#### edit
📌 📍 ✂️ ✏️ 🖋️ 🖊️ 🖌️ 🖍️ ✒️ {.fs-xl}

#### stars
💫 ⭐️ 🌟 ✨ ⚡️ ☀️ ☄️ 🌌 {.fs-xl}

#### elements
💥 🔥 🌪 🌈 💧 💦 ❄️ {.fs-xl}

#### tickets
🎫 🎟 {.fs-xl}

#### image
🎨 📷 📸 📹 🎥 📽️ 🎞️ 🎬 {.fs-xl}

#### audio
🎤 🎧 🎼 🎵 🎶 🔈 🔇 🔉 🔊 {.fs-xl}

#### light
💡 🪔 {.fs-xl}

#### globe / earth
🌐  🗺  🌎 🌍 🌏  {.fs-xl}

#### hearts
❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💖 💞 💔 {.fs-xl}

#### flags
🏳️ 🏴 🏁 🚩 🏳️‍🌈 🏳️ 🏴‍☠️ {.fs-xl}

#### calendar
📅 📆 🗓️ {.fs-xl}

#### charts
📈 📉 📊 {.fs-xl}

#### misc
♻️ 🐳 🩹 🚸 🚨 👔 👽️ 💀 ⚗️ 🐞 {.fs-xl}

---

:::

::: details emojis in code
```filetree

files
📄 📝 📑 📜 📃 🧾

folder
📁 📂 🗂️

hands
✋ 👈 👉 👆 👇 ☝️ 👍 👎
✋🏻 👈🏻 👉🏻 👆🏻 👇🏻 ☝🏻 👍🏻 👎🏻
✋🏼 👈🏼 👉🏼 👆🏼 👇🏼 ☝🏼 👍🏼 👎🏼
✋🏽 👈🏽 👉🏽 👆🏽 👇🏽 ☝🏽 👍🏽 👎🏽
✋🏾 👈🏾 👉🏾 👆🏾 👇🏾 ☝🏾 👍🏾 👎🏾
✋🏿 👈🏿 👉🏿 👆🏿 👇🏿 ☝🏿 👍🏿 👎🏿

user
👩‍💼 👨‍💼 👩 🧑 👱‍♂️ 👩‍🦳 👤 👥 
👩🏻‍💼 👨🏻‍💼 👩🏻 🧑🏻 👱🏻 👩🏻‍🦳
👩🏼‍💼 👨🏼‍💼 👩🏼 🧑🏼 👱🏼 👩🏼‍🦳
👩🏽‍💼 👨🏽‍💼 👩🏽 🧑🏽 👱🏽‍♂️ 👩🏽‍🦳
👩🏾‍💼 👨🏾‍💼 👩🏾 🧑🏾 👱🏾‍♂️ 👩🏾‍🦳
👩🏿‍💼 👨🏿‍💼 👩🏿 🧑🏿 👱🏿‍♂️ 👩🏿‍🦳

computer
🖥️ 💻
👩‍💻 👨‍💻 🧑‍💻
👩🏻‍💻 👨🏻‍💻 🧑🏻‍💻
👩🏼‍💻 👨🏼‍💻 🧑🏼‍💻
👩🏽‍💻 👨🏽‍💻 🧑🏽‍💻
👩🏾‍💻 👨🏾‍💻 🧑🏾‍💻
👩🏿‍💻 👨🏿‍💻 🧑🏿‍💻
⌨️ 

phone
📱 📲 📞 ☎️

symbols
❌ ⭕️ 🛑 ⛔️ 📛 💯 💢 ♨️ 
⚠️ ☢️ ☣️
❗️ ❕ ❓ ❔ ‼️ ⁉️
➕ ➖ ✖️
❎ ✳️ ❇️ ✴️
🔀 🔁 🔂 🔃 🔄
⏩ ⏪ ⏫ ⏬
🔼 🔽

checkmarks
✔️ ✅ ☑️

speach & bubbles
📣 📢 💬 🗨️ 💭 🗯️ 👁‍🗨 👁️

primitives
🔘 🔴 🟠 🟡 🟢 🔵 🟣 ⚫️ ⚪️ 🟤 
🟥 🟧 🟨 🟩 🟦 🟪 ⬛️ ⬜️ 🟫
🔺 🔻 
🔸 🔹 🔶 🔷 
🔳 🔲 ▪️ ▫️ ◾️ ◽️ ◼️ ◻️ 

traffic
🚧 🚦 🚥

time & navigation
🧭 ⏱ ⏲ ⌛️ ⏳

electricity
🔋 🔌

mechanics
🧰 🔧 🔨 🛠️ ⚙️ 🧲 🗜️

weapon
🔫 💣 🧨

test
💊 🩸 🧬 🧫 🧪 ⚗️ 🌡️

security
🔑 🗝️ 🔏 🔐 🔒 🔓

search
🔍 🔎

office
🗑 🗃️ 📋 📥 📤 📦

mail
🧧 ✉️ 📩 📨 📧
📪 📫 📬 📭 📮 📯

tag
🔖🏷️

books
📓 📔 📒 📕 📗 📘 📙 📚 📖 🗒️

edit
📌 📍 ✂️ ✏️ 🖋️ 🖊️ 🖌️ 🖍️ ✒️

stars
💫 ⭐️ 🌟 ✨ ⚡️ ☀️ ☄️ 🌌

elements
💥 🔥 🌪 🌈 💧 💦 ❄️

tickets
🎫 🎟

image
🎨 📷 📸 📹 🎥 📽️ 🎞️ 🎬 

audio
🎤 🎧 🎼 🎵 🎶 🔈 🔇 🔉 🔊

light
💡 🪔

globe 🌐
earth map 🗺
earth america 🌎
earth europe & africa 🌍
earth asia & pacific 🌏

hearts
❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💖 💞 💔 card: ♥️

flags
🏳️ 🏴 🏁 🚩 🏳️‍🌈 🏳️ 🏴‍☠️

calendar
📅 📆 🗓️

charts
📈 📉 📊

misc
♻️ 🐳 🩹 🚸 🚨 👔 👽️ 💀 ⚗️ 🐞

```
:::

::: details unicode characters in code
```filetree
unicode characters

files
🗋 🗌 🗍 · 🗎 🗏 🖹 🗐 🖺 🖻 · 🗅 🗆 🗇 · 🗈 🗉 🗊 · 🗑

folders
🖿 🗁 🗀

hands
☛ ☞

computer
🖥 🖧 🖳 🖴 🖵 🖸 🗔
🗔 🗕 🗖 🗗 🗘 🗙 🗚 🗛 🗜 🗝

phone & mail
☎ 🕻 🕼 🕽 🕾 🕿 🖀 🖁 
🖂 🖃 🖄 🖅 🖆 

speach & bubbles
🕩 🕪 🕫 🕬 🕭
🗨 🗩 🗪 🗫 🗬 🗭 🗮 🗯 🗰 🗱 🗲 🗣

edit
🖈 🖉 🖊 🖋 🖌 🖍

checkmarks
🗸 🗹 🗴 🗵 🗶 🗷 ⌦⌧ 

flags
🏲 🏳

symbols
‼️ ⁉️ 🏵 🏶 ⋆
⏭ ⏮ ⏯ ⏴⏵⏶⏷⏸⏹⏺
■□▪▫ ◌○●◙◦ ▲►▼◄ 🞁🞂🞃🞀
🞅🞅🞇🞉 🞑🞒🞓 🞔🞕🞖 
🞤🞥🞦🞧 🞪🞫🞬🞭🞮 🞯🞰🞱🞲🞳🞴
🞵🞶🞷🞸🞹🞺 🞻🞼🞽🞾🞿 🟈
🟉🟊🟌🟍🟎🟐 🟒🟔

arrows
🠀🠁🠂🠃 🠄🠅🠆🠇 🠈🠉🠊🠋 🠐🠑🠒🠓 🠔🠕🠖🠗 
🠘🠙🠚🠛 🠜🠝🠞🠟 🠠🠡🠢🠣 🠤🠥🠦🠧 🠧🠨🠩🠪🠫
🠬🠭🠮🠯 🠰🠱🠲🠳 🠴🠵🠶🠷 🠸🠹🠺🠻 🠼🠽🠾🠿
🡀🡁🡂🡃 🡄🡅🡆🡇 ⇦⇧⇨⇩⇳ ⇠⇡⇢⇣ 🢐🢑🢒🢓
🡐🡑🡒🡓🡔🡕🡖🡗🡘🡙 🡠🡡🡢🡣🡤🡥🡦🡧 🡨🡩🡪🡫🡬🡭🡮🡯
🡰🡱🡲🡳🡴🡵🡶🡷 🡸🡹🡺🡻🡼🡽🡾🡿 🢀🢁🢂🢃🢄🢅🢆🢇
←↑→↓↔↕↨ ⇵ ⇽⇾⇿ 

misc
⌨ ⌕ ⌖ ⌘ ☺☻ ♪♫

connectors
┌───────────┐ ╔═══════════╗
│  borders  │ ║  borders  ║
├─────┬─────┤ ╠═════╦═════╣
│  a  │  b  │ ║  a  ║  b  ║
├─────┼─────┤ ╠═════╬═════╣
│  c  │  d  │ ║  c  ║  d  ║
└─────┴─────┘ ╚═════╩═════╝
╒═══════════╕ ╓───────────╖
│  borders  │ ║  borders  ║
╞═════╤═════╡ ╟─────╥─────╢
│  a  │  b  │ ║  a  ║  b  ║
╞═════╪═════╡ ╟─────╫─────╢
│  c  │  d  │ ║  c  ║  d  ║
╘═════╧═════╛ ╙─────╨─────╜

─ │ ┌ ┐ └ ┘ ├ ┤ ┬ ┴ ┼
═ ║ ╔ ╗ ╚ ╝ ╠ ╣ ╦ ╩ ╬ 
    ╒ ╕ ╘ ╛ ╞ ╡ ╤ ╧ ╪
    ╓ ╖ ╙ ╜ ╟ ╢ ╥ ╨ ╫


┏━━━━━•❃°•°❀°•°❃•━━━━━┓

✧˚       🍏🍎         ˚✧

┗━━━━━•❃°•°❀°•°❃•━━━━━┛

```
:::

[def]: https://grandgeorg.de