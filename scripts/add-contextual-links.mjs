// Adds up to 3 in-body links per article to same-category posts, by linking the first occurrence of a
// 2-3 word phrase from the target's title in a body paragraph (never headings, code, tables, quotes, lists
// under FAQ, or existing links). Usage: node scripts/add-contextual-links.mjs [--dry-run]
import { readdir, readFile, writeFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";
import { KEYWORDS } from "./link-keywords.mjs";

const DIR = join(fileURLToPath(new URL(".", import.meta.url)), "../src/content/blog");
const DRY = process.argv.includes("--dry-run");
const MAX_LINKS = 3;

const STOP = new Set(
	"a an and the to for of in on at by with without from your you how what is are vs or so it its that this into over under before after every one tonight actually never all any can do get use using set up stop fix make best new old".split(" "),
);
// Phrases too generic to signal a specific article.
const GENERIC = new Set(["home office", "step by step", "monthly", "work week", "video calls", "household", "between windows", "deep clean", "square feet", "guide where", "most efficient", "save time", "windows laptop"]);

const files = (await readdir(DIR)).filter((f) => f.endsWith(".md"));
const posts = [];
for (const f of files) {
	const raw = await readFile(join(DIR, f), "utf-8");
	const end = raw.indexOf("---", 3) + 3;
	posts.push({
		file: f,
		slug: f.replace(/\.md$/, ""),
		raw,
		end,
		title: raw.match(/^title:\s*"?(.*?)"?\s*$/m)?.[1] ?? "",
		category: raw.match(/^category:\s*"?(.*?)"?\s*$/m)?.[1] ?? "",
		tags: (raw.slice(0, end).match(/^tags:\s*\n((?:\s+-\s+.*\n)+)/m)?.[1] ?? "").split("\n").map((l) => l.replace(/^\s+-\s+"?|"?\s*$/g, "")).filter((t) => t.includes(" ") && t.length >= 8),
	});
}

function phrases(title) {
	const w = title.replace(/[^A-Za-z0-9' -]/g, " ").split(/\s+/).filter(Boolean);
	const out = [];
	for (const n of [3, 2]) {
		for (let i = 0; i + n <= w.length; i++) {
			const gram = w.slice(i, i + n);
			if (STOP.has(gram[0].toLowerCase()) || STOP.has(gram[n - 1].toLowerCase())) continue;
			if (gram.some((x) => /^\d+$/.test(x))) continue;
			const p = gram.join(" ").toLowerCase();
			if (!GENERIC.has(p) && p.length >= 8) out.push(p);
		}
	}
	return out;
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const report = [];
let total = 0;

for (const post of posts) {
	const body = post.raw.slice(post.end);
	if (/\]\(\/blog\//.test(body) && (body.match(/\]\(\/blog\//g) ?? []).length >= MAX_LINKS) continue;
	const lines = body.split("\n");
	let inCode = false, inFaq = false;
	const eligible = lines.map((line) => {
		if (/^```/.test(line)) { inCode = !inCode; return false; }
		if (/^##\s/.test(line)) inFaq = /^##\s+(FAQ|Frequently)/i.test(line);
		if (inCode || inFaq) return false;
		return line.trim().length > 60 && !/^(#|\||>|\s*[-*]\s|\s*\d+\.\s)/.test(line);
	});

	const linkable = (p) => p.slug !== post.slug && !body.includes(`/blog/${p.slug}/`);
	const candidates = [
		...posts.filter((p) => p.category === post.category && linkable(p)).map((t) => ({ t, terms: [...phrases(t.title), ...t.tags.map((x) => x.toLowerCase())] })),
		...posts.filter(linkable).map((t) => ({ t, terms: Object.entries(KEYWORDS).find(([k]) => t.slug.includes(k))?.[1] ?? [] })),
	];
	const used = new Set();
	let added = (body.match(/\]\(\/blog\//g) ?? []).length;
	const before = added;
	for (const { t, terms } of candidates) {
		if (added >= MAX_LINKS) break;
		for (const ph of terms) {
			if (used.has(t.slug)) break;
			const re = new RegExp(`(?<![\\[\\w#-])(${esc(ph)})(?![\\w-]|\\]\\()`, /[A-Z]/.test(ph) ? "" : "i");
			const idx = lines.findIndex((l, i) => eligible[i] && re.test(l.replace(/\[[^\]]*\]\([^)]*\)/g, (m) => " ".repeat(m.length))));
			if (idx < 0) continue;
			lines[idx] = lines[idx].replace(re, `[$1](/blog/${t.slug}/)`);
			eligible[idx] = false; // max one new link per paragraph
			used.add(t.slug);
			added++;
			report.push({ from: post.slug.slice(11, 60), anchor: lines[idx].match(new RegExp(`\\[(${esc(ph)})\\]`, "i"))[1], to: t.slug.slice(11, 70) });
		}
	}
	total += added - before;
	if (!DRY && added > before) await writeFile(join(DIR, post.file), post.raw.slice(0, post.end) + lines.join("\n"), "utf-8");
}

if (DRY) {
	console.log("| Article | Anchor text | Links to |\n|---|---|---|");
	for (const r of report) console.log(`| ${r.from} | ${r.anchor} | ${r.to} |`);
}
const per = new Map();
for (const r of report) per.set(r.from, (per.get(r.from) ?? 0) + 1);
console.log(`\n${DRY ? "[dry-run] " : ""}${total} links added; articles with >=2: ${[...per.values()].filter((n) => n >= 2).length}/${posts.length}, with 0: ${posts.length - per.size}`);
