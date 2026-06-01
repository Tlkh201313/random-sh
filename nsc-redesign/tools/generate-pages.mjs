import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentPath = path.join(root, "assets", "content.js");
const pagesDir = path.join(root, "pages");
const appJs = "assets/site.js";
const appCss = "assets/site.css";

function read(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function write(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, value, "utf8");
}

const context = { window: {} };
vm.createContext(context);
vm.runInContext(read(contentPath), context, { filename: contentPath });
const content = context.window.NSC_CONTENT;

if (!content || !content.PAGES) {
  throw new Error("Could not load NSC content registry.");
}

const heroImage = "https://lh3.googleusercontent.com/aida/AP1WRLuK6WvI-8FgoZxyJJHQei96nKo33Q5WqvH9H1kwuQQv4z82UOq8JtZqiHEVLHBMTTVCyRVkH_M3y0tKJ7WdQ2_cizjzXLRq7mxGNgdP_JBLAXxiZq_8HTwHnjaH4Qrc_-uvM_vBLGiZ8_4Fw-JiH-ki7ADFwDjb2xppReFLDaeMvj1EN1WoHIDm9ddLCesRu7LK4rfSKE0U0CGgpkS1ELae6qoIPiiALvkFPX-vcaiAyn2VxQ1WGSs7FnY";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function pageTitle(slug, page) {
  if (slug === "home") return "Northstowe Secondary College";
  return `Northstowe Secondary College - ${page.title}`;
}

function descriptionFor(slug, page) {
  if (slug === "home") return page.summary;
  return `${page.summary} Official source and local route for ${page.title}.`;
}

function routeMode(slug) {
  return slug === "home" ? "root" : "page";
}

function assetPrefix(slug) {
  return slug === "home" ? "" : "../";
}

function htmlShell(slug, page) {
  const prefix = assetPrefix(slug);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(descriptionFor(slug, page))}">
  <meta name="theme-color" content="#40224f">
  <title>${escapeHtml(pageTitle(slug, page))}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${prefix}${appCss}">
  <script defer src="${prefix}assets/content.js"></script>
  <script defer src="${prefix}${appJs}"></script>
</head>
<body data-page="${slug}" data-route-mode="${routeMode(slug)}">
  <div id="app"></div>
  <noscript>This site needs JavaScript to render local Northstowe pages and working links.</noscript>
</body>
</html>
`;
}

write(path.join(root, "index.html"), htmlShell("home", content.PAGES.home));

for (const [slug, page] of Object.entries(content.PAGES)) {
  if (slug === "home") continue;
  write(path.join(pagesDir, `${slug}.html`), htmlShell(slug, page));
}

console.log(`Generated ${Object.keys(content.PAGES).length - 1} local pages plus index.html.`);
