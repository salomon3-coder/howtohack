/**
 * Validates internal blog links and H1 counts in all markdown content files.
 * Exits with code 1 if any broken links or multi-H1 articles are found.
 * Run via: npm run check-links
 */
import { readdir, readFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const CONTENT_DIR = join(__dirname, "../src/content/blog");

const files = (await readdir(CONTENT_DIR)).filter((f) => f.endsWith(".md"));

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

for (const file of files) {
  const content = await readFile(join(CONTENT_DIR, file), "utf-8");
  const slug = file.replace(/\.md$/, "");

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
}

if (errors.length > 0) {
  console.error("\nSEO link check failed:\n");
  errors.forEach((e) => console.error(`  ✗ ${e}`));
  console.error(
    `\n  ${brokenLinks} broken internal link(s), ${multiH1Articles} multi-H1 article(s)\n`
  );
  process.exit(1);
}

console.log(`✓ No broken internal links`);
console.log(`✓ No articles with multiple H1 headings`);
console.log(`  Checked ${files.length} articles.`);
