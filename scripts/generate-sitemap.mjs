// Build-time sitemap generator — lean, high-value canonical URLs only for fast crawling & AdSense quality
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = "https://bestanimalnames.com";
const TODAY = new Date().toISOString().split("T")[0];
const MAX_PER_SITEMAP = 800;

const publicDir = path.join(__dirname, "..", "public");
fs.mkdirSync(publicDir, { recursive: true });

// Remove stale/legacy sitemap XML files so public/ stays lean and accurate
for (const file of fs.readdirSync(publicDir)) {
  if (file.endsWith(".xml") && (file.startsWith("sitemap") || file.endsWith("-sitemap.xml"))) {
    fs.unlinkSync(path.join(publicDir, file));
  }
}

const dataDir = path.join(__dirname, "..", "src", "data", "animals");
const animals = JSON.parse(
  fs.readFileSync(path.join(dataDir, "index.json"), "utf-8")
);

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

function wrapSitemap(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}

function writeChunkedSitemap(baseName, urls, sitemapRefs) {
  if (urls.length === 0) return;
  const chunks = [];
  for (let i = 0; i < urls.length; i += MAX_PER_SITEMAP) {
    chunks.push(urls.slice(i, i + MAX_PER_SITEMAP));
  }

  if (chunks.length === 1) {
    const fname = `${baseName}.xml`;
    fs.writeFileSync(path.join(publicDir, fname), wrapSitemap(chunks[0]));
    sitemapRefs.push({ loc: `${BASE}/${fname}`, lastmod: TODAY });
    return;
  }

  chunks.forEach((chunk, idx) => {
    const fname = `${baseName}-${idx + 1}.xml`;
    fs.writeFileSync(path.join(publicDir, fname), wrapSitemap(chunk));
    sitemapRefs.push({ loc: `${BASE}/${fname}`, lastmod: TODAY });
  });
}

const sitemapRefs = [];

// ─── 1. CORE SITEMAP: static pages + guides + blog posts ───
const coreUrls = [
  urlEl(`${BASE}/`, "daily", "1.0"),
  urlEl(`${BASE}/animals/`, "weekly", "0.9"),
  urlEl(`${BASE}/guides/`, "weekly", "0.9"),
  urlEl(`${BASE}/blog/`, "weekly", "0.8"),
  urlEl(`${BASE}/about/`, "monthly", "0.6"),
  urlEl(`${BASE}/contact/`, "monthly", "0.6"),
  urlEl(`${BASE}/faq/`, "monthly", "0.6"),
  urlEl(`${BASE}/editorial-policy/`, "monthly", "0.6"),
  urlEl(`${BASE}/how-we-create-content/`, "monthly", "0.6"),
  urlEl(`${BASE}/privacy-policy/`, "monthly", "0.5"),
  urlEl(`${BASE}/terms/`, "monthly", "0.5"),
  urlEl(`${BASE}/disclaimer/`, "monthly", "0.5"),
  urlEl(`${BASE}/cookie-policy/`, "monthly", "0.5"),
];

// Blog posts
const blogDir = path.join(__dirname, "..", "src", "data", "blog");
try {
  const blogPosts = JSON.parse(fs.readFileSync(path.join(blogDir, "index.json"), "utf-8"));
  for (const p of blogPosts) {
    coreUrls.push(urlEl(`${BASE}/blog/${p.slug}/`, "weekly", "0.8"));
  }
} catch (_) {}

// Curated Guide pages
const guideDir = path.join(__dirname, "..", "src", "data", "guides");
try {
  const guides = JSON.parse(fs.readFileSync(path.join(guideDir, "index.json"), "utf-8"));
  for (const g of guides) {
    coreUrls.push(urlEl(`${BASE}/guide/${g.slug}/`, "weekly", "0.8"));
  }
} catch (_) {}

writeChunkedSitemap("sitemap-core", coreUrls, sitemapRefs);
console.log(`   sitemap-core: ${coreUrls.length} URLs`);

// ─── 2. ANIMALS SITEMAP: canonical main animal pages (160+ names, guide, FAQ) ───
const animalUrls = animals.map((a) => urlEl(`${BASE}/animal/${a.slug}/`, "weekly", "0.9"));
writeChunkedSitemap("sitemap-animals", animalUrls, sitemapRefs);
console.log(`   sitemap-animals: ${animalUrls.length} URLs`);

// ─── 3. SITEMAP INDEX ───
const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRefs
  .map(
    (ref) => `  <sitemap>
    <loc>${esc(ref.loc)}</loc>
    <lastmod>${ref.lastmod}</lastmod>
  </sitemap>`
  )
  .join("\n")}
</sitemapindex>
`;

fs.writeFileSync(path.join(publicDir, "sitemap-index.xml"), sitemapIndex);

// ─── 4. COMPACT MAIN SITEMAP.XML (fast-loading < 300KB, all high-value canonical URLs) ───
const allUrls = [...coreUrls, ...animalUrls];
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), wrapSitemap(allUrls));

console.log(`\n✅ Generated lean sitemaps (${sitemapRefs.length} chunk files)`);
console.log(`   Total canonical URLs: ${allUrls.length}`);
