import fs from "node:fs";
import path from "node:path";

const SERVER_APP_DIR = path.resolve(".next/server/app");

if (!fs.existsSync(SERVER_APP_DIR)) {
  console.error("ERROR: .next/server/app not found. Run `pnpm build` before `pnpm seo:check`.");
  process.exit(1);
}

function collectHtmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(full, out);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      out.push(full);
    }
  }
  return out;
}

function toRoutePath(filePath) {
  let rel = path.relative(SERVER_APP_DIR, filePath).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  rel = rel.replace(/\.html$/, "");
  // Strip route group segments like /(routes)/
  rel = rel.replace(/\/\([^)]+\)/g, "");
  if (rel.startsWith("(")) {
    rel = rel.replace(/^\([^)]+\)/, "");
  }
  return rel.startsWith("/") ? rel : `/${rel}`;
}

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripTags(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function getTemplateType(routePath) {
  if (routePath.startsWith("/hip-hop-merch-in/")) {
    const parts = routePath.split("/").filter(Boolean);
    if (parts.length === 2) return "location-state";
    if (parts.length === 3) return "location-district";
    if (parts.length === 4) return "location-town";
  }
  if (routePath.startsWith("/shop/")) return "category";
  if (routePath.startsWith("/artist-merch/")) return "artist";
  if (routePath.startsWith("/merch-for/")) return "genre";
  if (routePath.startsWith("/custom-artist-merch/")) return "b2b";
  if (routePath.startsWith("/events/")) return "event";
  if (routePath.startsWith("/guides/")) return "guide";
  return "core";
}

function getShingles(text, size = 5) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const set = new Set();
  for (let i = 0; i <= words.length - size; i++) {
    set.add(words.slice(i, i + size).join(" "));
  }
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const item of a) {
    if (b.has(item)) intersection++;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

const files = collectHtmlFiles(SERVER_APP_DIR).filter((f) => {
  const base = path.basename(f);
  return base !== "_not-found.html" && base !== "404.html" && base !== "500.html" && base !== "_global-error.html";
});

const errors = [];
const seenTitles = new Map();
const seenDescs = new Map();
const byTemplate = new Map();
const pageRecords = [];

for (const file of files) {
  const routePath = toRoutePath(file);
  const html = fs.readFileSync(file, "utf8");

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1].trim()) : "";

  const descMatch =
    html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) ||
    html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i);
  const description = descMatch ? decodeEntities(descMatch[1].trim()) : "";

  const robotsMatch =
    html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i) ||
    html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']robots["']/i);
  const robotsContent = robotsMatch ? robotsMatch[1].toLowerCase() : "";
  const isNoindex = robotsContent.includes("noindex");

  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  const h1Text = h1Matches.length > 0 ? stripTags(h1Matches[0][1]) : "";

  // Check img alts
  const imgMatches = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const m of imgMatches) {
    const attrs = m[1];
    if (/aria-hidden=["']true["']/i.test(attrs)) continue;
    const altMatch = attrs.match(/\balt=["']([^"']*)["']/i);
    if (!altMatch || !altMatch[1].trim()) {
      errors.push(`[${routePath}] Image missing non-empty alt attribute`);
    }
  }

  // Extract main content text (fallback to body)
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const contentHtml = mainMatch ? mainMatch[1] : html;
  // Exclude footer/nav inside main if any
  const cleanedHtml = contentHtml
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ");
  const text = stripTags(cleanedHtml);
  const wordCount = text ? text.split(/\s+/).length : 0;

  const template = getTemplateType(routePath);

  if (!title) {
    errors.push(`[${routePath}] Missing <title>`);
  } else if (title.length > 60) {
    errors.push(`[${routePath}] Title exceeds 60 chars (${title.length}): "${title}"`);
  }

  if (!description) {
    errors.push(`[${routePath}] Missing meta description`);
  } else if (description.length > 155) {
    errors.push(`[${routePath}] Description exceeds 155 chars (${description.length}): "${description}"`);
  }

  if (h1Matches.length !== 1) {
    errors.push(`[${routePath}] Expected 1 <h1>, found ${h1Matches.length}`);
  }

  if (!isNoindex) {
    if (seenTitles.has(title)) {
      errors.push(`[${routePath}] Duplicate title with ${seenTitles.get(title)}: "${title}"`);
    } else if (title) {
      seenTitles.set(title, routePath);
    }

    if (seenDescs.has(description)) {
      errors.push(`[${routePath}] Duplicate meta description with ${seenDescs.get(description)}`);
    } else if (description) {
      seenDescs.set(description, routePath);
    }

    if (template !== "core" && wordCount < 350) {
      errors.push(`[${routePath}] Word count ${wordCount} < 350 without noindex`);
    }
  }

  const rec = {
    routePath,
    template,
    title,
    description,
    h1Text,
    wordCount,
    isNoindex,
    shingles: template !== "core" ? getShingles(text, 5) : null,
  };
  pageRecords.push(rec);

  if (!byTemplate.has(template)) byTemplate.set(template, []);
  byTemplate.get(template).push(rec);
}

// Intra-template similarity check (>70% fails)
let maxSimilarityObserved = 0;
let maxSimilarityPair = "";

for (const [template, list] of byTemplate.entries()) {
  if (template === "core") continue;
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const sim = jaccard(list[i].shingles, list[j].shingles);
      if (sim > maxSimilarityObserved) {
        maxSimilarityObserved = sim;
        maxSimilarityPair = `${list[i].routePath} <-> ${list[j].routePath}`;
      }
      if (sim > 0.7) {
        errors.push(
          `[${template}] High similarity (${(sim * 100).toFixed(1)}% > 70%): ${list[i].routePath} <-> ${list[j].routePath}`
        );
      }
    }
  }
}

console.log("\n=== AIMWEAR SEO Check Report ===");
console.log(`Total pre-rendered HTML pages checked: ${pageRecords.length}`);
for (const [template, list] of [...byTemplate.entries()].sort()) {
  console.log(`  - ${template}: ${list.length} pages`);
}
console.log(
  `Max intra-template 5-gram similarity: ${(maxSimilarityObserved * 100).toFixed(1)}% (${maxSimilarityPair || "n/a"})`
);

const samplePaths = [
  "/hip-hop-merch-in/kerala/ernakulam/kochi",
  "/shop/hoodies",
  "/artist-merch/mury",
  "/merch-for/hip-hop",
  "/guides/hip-hop-fashion-in-kerala",
];
console.log("\n=== Sample Generated Pages ===");
for (const p of samplePaths) {
  const r = pageRecords.find((x) => x.routePath === p);
  if (r) {
    console.log(`Path: ${r.routePath}`);
    console.log(`  Title (${r.title.length}): ${r.title}`);
    console.log(`  Meta (${r.description.length}): ${r.description}`);
    console.log(`  H1: ${r.h1Text}`);
    console.log(`  Words: ${r.wordCount}`);
  }
}

if (errors.length > 0) {
  console.error(`\n❌ SEO Check FAILED with ${errors.length} error(s):`);
  for (const err of errors.slice(0, 40)) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("\n✅ SEO Check PASSED with 0 errors.");
