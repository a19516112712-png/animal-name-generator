// Build-time sitemap generator — lean flagship sitemap (~74 curated canonical URLs only)
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = "https://bestanimalnames.com";
const TODAY = new Date().toISOString().split("T")[0];
const publicDir = path.join(__dirname, "..", "public");

fs.mkdirSync(publicDir, { recursive: true });

// Remove any legacy/stale sitemap XML files
for (const file of fs.readdirSync(publicDir)) {
  if (file.endsWith(".xml") && (file.startsWith("sitemap") || file.endsWith("-sitemap.xml"))) {
    fs.unlinkSync(path.join(publicDir, file));
  }
}

const flagshipNames = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "src", "data", "flagship-names.json"), "utf-8")
);
const animalSlugs = Object.keys(flagshipNames);

const guideSlugs = [
  "how-to-name-your-dog",
  "how-to-name-your-cat",
  "how-to-name-birds-and-parrots",
  "naming-small-pets-guide",
  "naming-reptiles-and-aquarium-pets",
  "japanese-animal-names",
  "mythological-animal-names",
  "multi-pet-household-naming",
];

const blogSlugs = [
  "complete-guide-choosing-pet-name",
  "teach-your-pet-its-name",
  "top-dog-names-by-personality",
  "unique-cat-names-stand-out",
  "nature-inspired-animal-names",
  "food-names-for-pets-delicious",
  "norse-viking-animal-names",
  "literary-animal-names-books",
  "color-based-animal-names",
  "rescue-pet-renaming-guide",
  "short-one-syllable-pet-names",
  "farm-and-backyard-animal-names",
];

function esc(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function urlEl(url, changefreq, priority) {
  return `  <url>
    <loc>${esc(url)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

const urls = [
  // Core & interactive tools
  urlEl(`${BASE}/`, "weekly", "1.0"),
  urlEl(`${BASE}/name-finder/`, "weekly", "0.95"),
  urlEl(`${BASE}/animals/`, "weekly", "0.9"),
  urlEl(`${BASE}/guides/`, "weekly", "0.9"),
  urlEl(`${BASE}/blog/`, "weekly", "0.9"),

  // 40 Flagship Species
  ...animalSlugs.map((slug) => urlEl(`${BASE}/animal/${slug}/`, "monthly", "0.85")),

  // 8 In-Depth Guides
  ...guideSlugs.map((slug) => urlEl(`${BASE}/guide/${slug}/`, "monthly", "0.85")),

  // 12 Editorial Blog Articles
  ...blogSlugs.map((slug) => urlEl(`${BASE}/blog/${slug}/`, "monthly", "0.8")),

  // 9 Trust & Legal Compliance Pages
  urlEl(`${BASE}/about/`, "monthly", "0.6"),
  urlEl(`${BASE}/editorial-policy/`, "monthly", "0.6"),
  urlEl(`${BASE}/how-we-create-content/`, "monthly", "0.6"),
  urlEl(`${BASE}/contact/`, "monthly", "0.6"),
  urlEl(`${BASE}/faq/`, "monthly", "0.6"),
  urlEl(`${BASE}/privacy-policy/`, "yearly", "0.4"),
  urlEl(`${BASE}/terms/`, "yearly", "0.4"),
  urlEl(`${BASE}/disclaimer/`, "yearly", "0.4"),
  urlEl(`${BASE}/cookie-policy/`, "yearly", "0.4"),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE}/sitemap.xml</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
</sitemapindex>
`;

fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml);
fs.writeFileSync(path.join(publicDir, "sitemap-index.xml"), sitemapIndexXml);

console.log(`✅ Generated flagship sitemap.xml with ${urls.length} high-value canonical URLs`);
