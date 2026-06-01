import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = path.join(root, "index.html");
const pagesDir = path.join(root, "pages");
const contentPath = path.join(root, "assets", "content.js");

const failures = [];

function fail(message) {
  failures.push(message);
}

function read(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

if (!fs.existsSync(contentPath)) {
  fail("Missing assets/content.js");
} else {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read(contentPath), context, { filename: contentPath });
  const content = context.window.NSC_CONTENT;
  const sitePages = Object.entries(content?.PAGES || {})
    .filter(([slug]) => slug !== "home")
    .map(([slug, page]) => ({
      slug,
      title: page.title,
      officialUrl: page.officialUrl,
      points: page.keyPoints || [],
    }));

  if (!Array.isArray(sitePages) || sitePages.length < 50) {
    fail("SITE_PAGES must contain full sitemap local pages");
  }

  for (const page of sitePages) {
    if (!page.slug || !page.title || !page.officialUrl || !Array.isArray(page.points)) {
      fail(`Invalid page data: ${page.slug || page.title || "unknown"}`);
      continue;
    }

    const filePath = path.join(pagesDir, `${page.slug}.html`);
    if (!fs.existsSync(filePath)) {
      fail(`Missing local page file: pages/${page.slug}.html`);
    }
  }

  const requiredLinks = [
    "about-us",
    "curriculum",
    "admissions",
    "news",
    "contact",
    "safeguarding",
    "term-dates-2025-2026",
    "policies",
  ];

  for (const slug of requiredLinks) {
    if (!sitePages.some((page) => page.slug === slug)) {
      fail(`Missing required route: ${slug}`);
    }
  }

  const linkValues = [
    content?.CONTACT?.mapsUrl,
    content?.CONTACT?.mapsEmbed,
    ...Object.values(content?.EXTERNAL_LINKS || {}),
  ];
  if (!linkValues.some((link) => String(link).includes("google.com/maps"))) {
    fail("Missing real Google Maps link");
  }
}

const htmlFiles = [
  indexPath,
  ...(fs.existsSync(pagesDir)
    ? fs.readdirSync(pagesDir).filter((file) => file.endsWith(".html")).map((file) => path.join(pagesDir, file))
    : []),
];

for (const filePath of htmlFiles) {
  const html = read(filePath);
  const relative = path.relative(root, filePath).replaceAll("\\", "/");

  if (html.includes('href="#"')) {
    fail(`${relative} contains placeholder href="#"`);
  }

  if (html.includes("fake") || html.includes("placeholder")) {
    fail(`${relative} contains fake/placeholder wording`);
  }

  const localLinks = [...html.matchAll(/href="([^"]+\.html(?:#[^"]*)?)"/g)].map((match) => match[1].split("#")[0]);
  for (const href of localLinks) {
    const resolved = path.resolve(path.dirname(filePath), href);
    if (!fs.existsSync(resolved)) {
      fail(`${relative} links to missing file: ${href}`);
    }
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Validated ${htmlFiles.length} HTML files and site content registry.`);
