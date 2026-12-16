import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
const routes = [
  "index.html",
  "instagram-schriftgenerator/index.html",
  "tattoo-schriftgenerator/index.html",
  "schreibschrift-generator/index.html",
  "symbole-schriftgenerator/index.html",
  "altdeutsch-schriftgenerator/index.html",
  "facebook-schriftgenerator/index.html",
  "whatsapp-schriftgenerator/index.html",
  "discord-schriftgenerator/index.html",
  "kleine-schrift-generator/index.html",
  "fett-schriftgenerator/index.html",
  "ueber-uns/index.html",
  "kontakt/index.html",
  "impressum/index.html",
  "datenschutz/index.html",
  "404.html",
];

const generatorRoutes = routes.filter((file) => !file.startsWith("ueber") && !file.startsWith("kontakt") && !file.startsWith("impressum") && !file.startsWith("datenschutz") && file !== "404.html");
const legalRoutes = ["ueber-uns/index.html", "kontakt/index.html", "impressum/index.html", "datenschutz/index.html", "404.html"];
const errors = [];

const unicode = spawnSync(
  process.execPath,
  [
    "--experimental-strip-types",
    "-e",
    "import { unicodeSelfTest, styles } from './src/data/unicodeStyles.ts'; const errors = unicodeSelfTest(); if (errors.length) { console.error(errors.join('\\n')); process.exit(1); } console.log('unicode', styles.length);",
  ],
  { cwd: root, encoding: "utf8" },
);
if (unicode.status !== 0) {
  errors.push(unicode.stderr || unicode.stdout || "unicode self-test failed");
} else {
  console.log(unicode.stdout.trim());
}

for (const file of ["robots.txt", ".htaccess", "sitemap-index.xml"]) {
  if (!existsSync(path.join(dist, file))) errors.push(`missing dist/${file}`);
}

for (const rel of routes) {
  const file = path.join(dist, rel);
  if (!existsSync(file)) {
    errors.push(`missing ${rel}`);
    continue;
  }
  const html = readFileSync(file, "utf8");
  if (!html.includes('rel="canonical"')) errors.push(`${rel} missing canonical`);
  if (!html.includes("BreadcrumbList")) errors.push(`${rel} missing BreadcrumbList`);
  if (rel !== "404.html" && !html.includes('lang="de"')) errors.push(`${rel} missing lang`);
  if (generatorRoutes.includes(rel)) {
    if (!html.includes("WebApplication")) errors.push(`${rel} missing WebApplication`);
    if (!html.includes("FAQPage")) errors.push(`${rel} missing FAQPage`);
    if (!html.includes("Häufig gestellte Fragen (FAQ)")) errors.push(`${rel} missing FAQ heading`);
  }
  if (legalRoutes.includes(rel) && !html.includes("WebPage")) errors.push(`${rel} missing WebPage`);
  if (rel === "datenschutz/index.html" && (!html.includes("localStorage") || !html.includes("AdSense"))) {
    errors.push("datenschutz missing localStorage or AdSense");
  }
  if (rel === "impressum/index.html" && !html.includes("[Platzhalter]")) errors.push("impressum missing placeholder");
  const banned = ["dein-schriftgenerator", "mein-schriftgenerator", "schriftgenerator.eu", "schriftgenerator.com", "schriftgenerator.net"];
  for (const term of banned) {
    if (html.toLowerCase().includes(term)) errors.push(`${rel} contains banned term ${term}`);
  }
}

function walk(dir, found = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, found);
    else if (entry.endsWith(".html")) found.push(full);
  }
  return found;
}

const files = walk(dist);

function targetExists(urlPath) {
  const clean = urlPath.split("#")[0]?.split("?")[0] ?? "/";
  if (clean === "/" || clean === "") return true;
  const rel = decodeURIComponent(clean.replace(/^\//, ""));
  const direct = path.join(dist, rel);
  if (existsSync(direct) && statSync(direct).isFile()) return true;
  const folder = rel.endsWith("/") ? rel.slice(0, -1) : rel;
  return existsSync(path.join(dist, folder, "index.html"));
}

for (const file of files) {
  const html = readFileSync(file, "utf8");
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    if (!targetExists(href)) errors.push(`${path.relative(dist, file)} broken link ${href}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`verified ${routes.length} routes, ${files.length} html files`);
