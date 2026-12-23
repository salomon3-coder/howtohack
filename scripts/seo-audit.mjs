// Post-build SEO audit: reads dist/ and reports regressions.
// Exit code 1 only for: broken internal links, an article with fewer than 3 inbound links,
// more than one H1, or a <title> over 60 characters. Everything else is a warning.
// Usage: npm run build && npm run seo:check
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const SITE = "https://howtohack.net";
const MIN_INBOUND = 3;
const TITLE_MAX = 60;
const DESC_RANGE = [120, 160];

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s) =>
	s.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (m, e) => {
		if (e[0] !== "#") return ENTITIES[e.toLowerCase()] ?? m;
		return String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
	});
const attr = (tag, name) => {
	const m = tag.match(new RegExp(`\\s${name}(?:=(?:"([^"]*)"|'([^']*)'|([^\\s>]+)))?(?=[\\s/>])`, "i"));
	return m ? decode(m[1] ?? m[2] ?? m[3] ?? "") : null;
};
const metaContent = (html, key) => {
	const tag = (html.match(/<meta\b[^>]*>/gi) ?? []).find((t) => attr(t, "name") === key || attr(t, "property") === key);
	return tag ? attr(tag, "content") : null;
};

const sitemapFile = join(DIST, "sitemap-0.xml");
if (!existsSync(sitemapFile)) {
	console.error("dist/sitemap-0.xml not found. Run `npm run build` first.");
	process.exit(1);
}
const sitemapEntries = [...readFileSync(sitemapFile, "utf8").matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
const pathOf = (entry) => new URL(entry.match(/<loc>([^<]+)<\/loc>/)[1]).pathname;
const sitemap = new Set(sitemapEntries.map(pathOf));
const withoutLastmod = sitemapEntries.filter((e) => !e.includes("<lastmod>")).map(pathOf);

const errors = [];
const warnings = [];
// Removed URLs must not come back: not in the sitemap, not built, not linked from any page.
const removed = JSON.parse(readFileSync(join(ROOT, "src/data/removed-urls.json"), "utf8"));
const htmlFiles = readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith(".html"));
const allHtml = htmlFiles.map((f) => [f, readFileSync(join(DIST, f), "utf8")]);
for (const url of removed) {
	if (sitemap.has(url)) errors.push(`REMOVED URL IN SITEMAP  ${url}`);
	if (existsSync(join(DIST, url, "index.html"))) errors.push(`REMOVED URL STILL BUILT  ${url}`);
	for (const [file, html] of allHtml) if (html.includes(url)) errors.push(`REMOVED URL LINKED FROM ${file}  ${url}`);
}

/** Every page directory directly under dist/<section>/ (pagination excluded). */
function loadPages(section) {
	const dir = join(DIST, section);
	if (!existsSync(dir)) return [];
	return readdirSync(dir, { withFileTypes: true })
		.filter((d) => d.isDirectory() && d.name !== "page" && existsSync(join(dir, d.name, "index.html")))
		.map((d) => ({ section, url: `/${section}/${d.name}/`, html: readFileSync(join(dir, d.name, "index.html"), "utf8") }));
}

const posts = loadPages("blog");
const news = loadPages("ai-news");
const inbound = new Map(posts.map((p) => [p.url, new Set()]));
const schemaTypes = new Map();
const authorTypes = new Map();
const count = (map, key) => map.set(key, (map.get(key) ?? 0) + 1);
const totals = { links: 0, images: 0 };

for (const { section, url, html } of [...posts, ...news]) {
	const fail = (msg) => errors.push(`${msg}  ${url}`);
	const warn = (msg) => warnings.push(`${msg}  ${url}`);

	// <article> elements are nested, so take everything from the first opening to the last closing tag.
	const start = html.search(/<article\b/i);
	const article = start < 0 ? "" : html.slice(start, html.lastIndexOf("</article>"));
	if (!article) warn("NO <article>");

	for (const [tag] of article.matchAll(/<a\b[^>]*>/gi)) {
		const href = attr(tag, "href");
		if (!href || href.startsWith("#")) continue;
		let target;
		try { target = new URL(href, SITE + url); } catch { fail(`INVALID LINK ${href}`); continue; }
		if (target.origin !== SITE || target.pathname.startsWith("/cdn-cgi/")) continue;
		totals.links++;
		if (!sitemap.has(target.pathname)) fail(`BROKEN LINK ${target.pathname}`);
		else if (target.pathname !== url) inbound.get(target.pathname)?.add(url);
	}

	const h1 = (html.match(/<h1\b/gi) ?? []).length;
	if (h1 > 1) fail(`${h1} H1`);
	if (h1 === 0) warn("NO H1");

	const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim();
	if (title.length > TITLE_MAX) fail(`TITLE ${title.length} chars`);
	if (!title) warn("NO TITLE");
	const desc = metaContent(html, "description") ?? "";
	if (desc.length < DESC_RANGE[0] || desc.length > DESC_RANGE[1]) warn(`DESCRIPTION ${desc.length} chars`);

	for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
		totals.images++;
		const missing = ["alt", "width", "height"].filter((a) => attr(tag, a) === null);
		if (missing.length) warn(`IMG WITHOUT ${missing.join("/")}`);
	}
	for (const key of ["og:title", "og:description", "og:image", "og:url", "twitter:card", "twitter:title", "twitter:image"]) {
		if (!metaContent(html, key)) warn(`NO ${key}`);
	}

	const types = [];
	for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
		try {
			for (const node of [JSON.parse(json)].flat()) {
				types.push(node["@type"]);
				count(schemaTypes, node["@type"]);
				if (node.author) count(authorTypes, node.author["@type"]);
			}
		} catch { warn("INVALID JSON-LD"); }
	}
	for (const t of section === "blog" ? ["Article", "BreadcrumbList"] : ["NewsArticle", "BreadcrumbList"]) {
		if (!types.includes(t)) warn(`NO ${t} JSON-LD`);
	}
	if (!/<time\b[^>]*datetime=/i.test(article)) warn("NO <time>");
	if (section === "blog") {
		const hero = article.match(/<figure class="hero-figure"[\s\S]*?(<img\b[^>]*>)/i)?.[1];
		if (!hero || attr(hero, "fetchpriority") !== "high") warn("HERO WITHOUT fetchpriority=high");
	}
}

// Only guides need inbound links: a news edition is new every day and is reached from /ai-news/.
const counts = [...inbound].map(([url, from]) => [url, from.size]).sort((a, b) => a[1] - b[1]);
for (const [url, n] of counts) if (n < MIN_INBOUND) errors.push(`ONLY ${n} INBOUND LINKS  ${url}`);
if (withoutLastmod.length) warnings.push(`NO LASTMOD  ${withoutLastmod.join(" ")}`);

// Related guides: at least 3 of 4 should share the category (or all the category has, if it is smaller).
const categoryOf = new Map(posts.map((p) => [p.url, p.html.match(/<a class="badge" href="([^"]+)"/)?.[1]]));
let relatedOk = 0;
const notes = [];
for (const { url, html } of posts) {
	const block = html.match(/<aside class="related-guides"[\s\S]*?<\/aside>/)?.[0] ?? "";
	const targets = [...block.matchAll(/href="(\/blog\/[^"]+)"/g)].map((m) => m[1]);
	const same = targets.filter((t) => categoryOf.get(t) === categoryOf.get(url)).length;
	const available = posts.filter((p) => p.url !== url && categoryOf.get(p.url) === categoryOf.get(url)).length;
	if (targets.length === 4 && same >= Math.min(3, available)) relatedOk++;
	else warnings.push(`RELATED ${same} of ${targets.length} in the same category  ${url}`);
	if (available < 3) notes.push(`    ${same} of ${targets.length} related share category (only ${available} other in it): ${url}`);
}

const fmt = (map) => [...map].map(([k, v]) => `${k} ${v}`).join(", ") || "none";
console.log(`SEO audit: ${posts.length} articles, ${news.length} news editions, ${sitemap.size} sitemap URLs`);
console.log(`  Internal links inside <article>: ${totals.links}; images: ${totals.images}`);
if (counts.length) console.log(`  Inbound links per article: min ${counts[0][1]}, max ${counts.at(-1)[1]}`);
console.log(`  Related guides by category: ${relatedOk}/${posts.length} OK`);
for (const n of notes) console.log(n);
console.log(`  JSON-LD: ${fmt(schemaTypes)}`);
console.log(`  Authors: ${fmt(authorTypes)}`);
if (process.argv.includes("--verbose")) for (const [url, n] of counts) console.log(`    ${n}  ${url}`);
if (warnings.length) console.log(`\n${warnings.length} warning(s):\n${warnings.map((w) => `  ! ${w}`).join("\n")}`);
if (errors.length) {
	console.error(`\n${errors.length} error(s):\n${errors.map((e) => `  x ${e}`).join("\n")}`);
	process.exit(1);
}
console.log("\nOK: no broken links, inbound >= 3, one H1, titles <= 60.");
