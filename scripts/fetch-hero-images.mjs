// Downloads each article's Unsplash hero image into src/assets/heroes/<slug>.jpg so Astro can
// optimise and self-host it (no third-party request for the LCP image). Skips files that exist.
// Usage: node scripts/fetch-hero-images.mjs [--force]
import { readdir, readFile, writeFile, mkdir, access } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const BLOG = join(ROOT, "src/content/blog");
const OUT = join(ROOT, "src/assets/heroes");
const FORCE = process.argv.includes("--force");

async function download(url) {
	const u = new URL(url);
	u.searchParams.set("w", "1600");
	u.searchParams.set("q", "80");
	u.searchParams.set("fm", "jpg");
	u.searchParams.delete("auto");
	const res = await fetch(u);
	const type = res.headers.get("content-type") ?? "";
	return res.ok && type.startsWith("image/") ? Buffer.from(await res.arrayBuffer()) : null;
}

/** Real images.unsplash.com URL behind an unsplash.com/photos/<slug>-<id> page, or null. */
async function resolveFromSource(source) {
	const id = source?.match(/unsplash\.com\/photos\/(?:[^/?#]*-)?([A-Za-z0-9_-]{11})(?:[/?#]|$)/)?.[1];
	if (!id) return null;
	const res = await fetch(`https://unsplash.com/photos/${id}/download`, { redirect: "manual" });
	const loc = res.headers.get("location");
	if (!loc?.includes("images.unsplash.com")) return null;
	const u = new URL(loc);
	return `${u.origin}${u.pathname}?auto=format&fit=crop&w=1200&q=80`;
}

/**
 * Saves the hero to src/assets/heroes/<slug>.jpg. Generated posts sometimes carry an invented
 * photo id; then the real photo is resolved from the source page and returned as fixedUrl.
 */
export async function fetchHero(slug, url, source, { force = false } = {}) {
	if (!url || !url.includes("images.unsplash.com")) return { status: "skip-not-unsplash" };
	const dest = join(OUT, `${slug}.jpg`);
	if (!force) {
		try { await access(dest); return { status: "exists" }; } catch {}
	}
	let fixedUrl;
	let buf = await download(url);
	if (!buf) {
		fixedUrl = await resolveFromSource(source);
		buf = fixedUrl ? await download(fixedUrl) : null;
	}
	if (!buf) return { status: "fail" };
	await mkdir(OUT, { recursive: true });
	await writeFile(dest, buf);
	return { status: fixedUrl ? "downloaded-fixed" : "downloaded", fixedUrl };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const files = (await readdir(BLOG)).filter((f) => f.endsWith(".md"));
	const counts = {};
	for (const f of files) {
		const md = await readFile(join(BLOG, f), "utf8");
		const url = md.match(/^\s+url:\s*"?([^"\r\n]+)/m)?.[1];
		const source = md.match(/^\s+source:\s*"?([^"\r\n]+)/m)?.[1];
		const { status, fixedUrl } = await fetchHero(f.replace(/\.md$/, ""), url, source, { force: FORCE });
		counts[status] = (counts[status] ?? 0) + 1;
		if (fixedUrl) await writeFile(join(BLOG, f), md.replace(url, fixedUrl));
		if (status !== "exists" && status !== "downloaded") console.warn(`  ${f}: ${status}`);
	}
	console.log(counts);
}
