/**
 * Validates internal links and H1 counts in all markdown content files (guides and AI news),
 * and the YYYY-MM-DD-<topic>.md file names of the news editions.
 * Exits with code 1 if any broken links or multi-H1 articles are found.
 * Run via: npm run check-links
 */
import { readdir, readFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const CONTENT_DIR = join(__dirname, "../src/content/blog");

const NEWS_DIR = join(__dirname, "../src/content/news");

const files = (await readdir(CONTENT_DIR)).filter((f) => f.endsWith(".md"));
const newsFiles = (await readdir(NEWS_DIR)).filter((f) => f.endsWith(".md"));
const newsSlugs = new Set(newsFiles.map((f) => f.replace(/\.md$/, "")));

// Build set of real slugs (filename without .md extension)
const realSlugs = new Set(files.map((f) => f.replace(/\.md$/, "")));

// Map slug-without-date-prefix → full slug (for detecting leftover short slugs)
const slugByTail = new Map();
for (const slug of realSlugs) {
  const tail = slug.replace(/^\d{4}-\d{2}-\d{2}-/, "");
  slugByTail.set(tail, slug);
}

let brokenLinks = 0;
let multiH1Articles = 0;
const errors = [];

let badNames = 0;
for (const file of newsFiles) {
  if (!/^\d{4}-\d{2}-\d{2}-[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(file)) {
    errors.push(`BAD NAME  ${file}  (expected YYYY-MM-DD-main-topic.md)`);
    badNames++;
  }
}

const allFiles = [...files.map((f) => [CONTENT_DIR, f]), ...newsFiles.map((f) => [NEWS_DIR, f])];
for (const [dir, file] of allFiles) {
  const content = await readFile(join(dir, file), "utf-8");

  // ----- H1 check: the layout renders the only H1, so the markdown body must have none -----
  const bodyStart = content.indexOf("---", 3) + 3;
  const body = content.slice(bodyStart).replace(/```[\s\S]*?```/g, "");
  const h1s = body.match(/^# .+/gm) ?? [];
  if (h1s.length > 0) {
    errors.push(`MULTI-H1  ${file}  (layout H1 + ${h1s.length} in markdown)`);
    multiH1Articles++;
  }

  // ----- Internal link check -----
  const linkRe = /\[([^\]]+)\]\((\/blog\/[^)]+)\)/g;
  let match;
  while ((match = linkRe.exec(content)) !== null) {
    const target = match[2].replace(/\/$/, ""); // strip trailing slash
    const targetSlug = target.replace(/^\/blog\//, "");

    if (!realSlugs.has(targetSlug)) {
      // Also accept if it matches a tail (old-style short slug that maps to real post)
      if (!slugByTail.has(targetSlug)) {
        errors.push(`BROKEN    ${file}  →  /blog/${targetSlug}/`);
        brokenLinks++;
      }
    }
  }

  for (const [, newsSlug] of content.matchAll(/\]\(\/ai-news\/([^)/]+)\/?\)/g)) {
    if (!newsSlugs.has(newsSlug)) {
      errors.push(`BROKEN    ${file}  →  /ai-news/${newsSlug}/`);
      brokenLinks++;
    }
  }
}

if (errors.length > 0) {
  console.error("\nSEO link check failed:\n");
  errors.forEach((e) => console.error(`  ✗ ${e}`));
  console.error(
    `\n  ${brokenLinks} broken internal link(s), ${multiH1Articles} multi-H1 article(s), ${badNames} bad file name(s)\n`
  );
  process.exit(1);
}

console.log(`✓ No broken internal links`);
console.log(`✓ No articles with multiple H1 headings`);
console.log(`  Checked ${files.length} articles and ${newsFiles.length} news editions.`);
