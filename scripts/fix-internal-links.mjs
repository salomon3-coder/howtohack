// One-time migration: rewrites broken /blog/ links to the closest real article (keyword overlap on
// slug + title + tags, >=2 shared words) or de-links them, and drops "## Internal Links" sections.
// Usage: node scripts/fix-internal-links.mjs [--dry-run]   (dry run prints the replacement table)
import { readdir, readFile, writeFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";

const DIR = join(fileURLToPath(new URL(".", import.meta.url)), "../src/content/blog");
const DRY = process.argv.includes("--dry-run");

const STOP = new Set(
	"a an and the to for of in on at by with without from your you how what is are vs best guide tips ideas basics complete simple easy free budget home step setup set up use using into before after over under that this it do every new".split(" "),
);
const words = (s) =>
	s.toLowerCase().replace(/[^a-z0-9]+/g, " ").split(" ")
		.map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w))
		.filter((w) => w.length > 2 && !STOP.has(w) && !/^\d+$/.test(w));

const files = (await readdir(DIR)).filter((f) => f.endsWith(".md"));
const posts = [];
for (const f of files) {
	const c = await readFile(join(DIR, f), "utf-8");
	const title = c.match(/^title:\s*"?(.*?)"?\s*$/m)?.[1] ?? "";
	const tags = [...c.matchAll(/^\s+-\s+"?([^"\n]+)"?\s*$/gm)].map((m) => m[1]).join(" ");
	const slug = f.replace(/\.md$/, "");
	posts.push({ slug, title, vocab: new Set(words(`${slug} ${title} ${tags}`)) });
}
const realSlugs = new Set(posts.map((p) => p.slug));

function bestMatch(brokenSlug, selfSlug) {
	const tail = brokenSlug.replace(/^\d{4}-\d{2}-\d{2}-/, "");
	const exact = posts.find((p) => p.slug.replace(/^\d{4}-\d{2}-\d{2}-/, "") === tail);
	if (exact) return { post: exact, score: 99 };
	let best = null;
	for (const p of posts) {
		if (p.slug === selfSlug) continue;
		const score = words(tail).filter((w) => p.vocab.has(w)).length;
		if (!best || score > best.score) best = { post: p, score };
	}
	return best && best.score >= 2 ? best : null;
}

const table = new Map();
let fixed = 0, delinked = 0, sections = 0;
for (const f of files) {
	const self = f.replace(/\.md$/, "");
	const original = await readFile(join(DIR, f), "utf-8");
	let c = original;
	const sectionRe = /\r?\n(---\s*\r?\n+)?##\s+Internal Links\s*\r?\n[\s\S]*?(?=\r?\n## |$)/;
	if (sectionRe.test(c)) { c = c.replace(sectionRe, "\n"); sections++; }
	c = c.replace(/\[([^\]]+)\]\(\/blog\/([^)/]+)\/?\)/g, (full, text, slug) => {
		if (realSlugs.has(slug)) return full;
		const m = bestMatch(slug, self);
		table.set(slug, m ? `${m.post.slug} (${m.score === 99 ? "exact" : `${m.score} words`})` : "DE-LINK");
		if (m) { fixed++; return `[${text}](/blog/${m.post.slug}/)`; }
		delinked++;
		return text;
	});
	if (!DRY && c !== original) await writeFile(join(DIR, f), c, "utf-8");
}

if (DRY) {
	console.log("| Broken URL | Replacement |\n|---|---|");
	for (const [k, v] of [...table].sort()) console.log(`| /blog/${k}/ | ${v === "DE-LINK" ? "DE-LINK" : `/blog/${v}`} |`);
}
console.log(`\n${DRY ? "[dry-run] " : ""}${fixed} links rewritten, ${delinked} de-linked, ${sections} "Internal Links" sections removed`);
