// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

const BLOG_DIR = new URL('./src/content/blog/', import.meta.url);

/** slug -> ISO lastmod (updatedDate, falling back to pubDate) read from frontmatter. */
function loadPostDates() {
	const dates = new Map();
	for (const file of readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md'))) {
		const fm = readFileSync(new URL(file, BLOG_DIR), 'utf8').split(/^---\s*$/m)[1] ?? '';
		const pick = (key) => fm.match(new RegExp(`^${key}:\\s*["']?([^"'\\r\\n]+)`, 'm'))?.[1];
		const raw = pick('updatedDate') ?? pick('pubDate');
		const d = raw ? new Date(raw) : null;
		if (d && !Number.isNaN(d.getTime())) dates.set(file.replace(/\.md$/, ''), d.toISOString());
	}
	return dates;
}

const postDates = loadPostDates();

/** category slug -> newest lastmod among its posts (slugs mirror src/data/categories.ts). */
const CATEGORY_SLUGS = { "Save Money & Energy": "save-money-energy", "Work From Home & Productivity": "work-from-home", "Tech Fixes": "tech-fixes", "Online Security": "online-security" };
const categoryDates = new Map();
for (const file of readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"))) {
	const cat = readFileSync(new URL(file, BLOG_DIR), "utf8").match(/^category:\s*"?([^"\r\n]+)/m)?.[1];
	const slug = CATEGORY_SLUGS[cat];
	const d = postDates.get(file.replace(/\.md$/, ""));
	if (slug && d && (!categoryDates.has(slug) || d > categoryDates.get(slug))) categoryDates.set(slug, d);
}
const latestPost = [...postDates.values()].sort().at(-1);

// https://astro.build/config
export default defineConfig({
	site: 'https://howtohack.net',
	// All CSS is about 20 KB (5 KB gzipped): inline it so no stylesheet blocks the first render.
	build: { inlineStylesheets: 'always' },
	// Every token colour of this theme, comments included, passes 4.5:1 on its background.
	markdown: { shikiConfig: { theme: 'github-dark-default' } },
	integrations: [
		sitemap({
			filter: (page) => {
				const { pathname } = new URL(page);
				if (/^\/blog\/page\/\d+\/?$/.test(pathname)) return false;
				if (pathname.startsWith('/article-demo')) return false;
				if (pathname.startsWith('/faq-demo')) return false;
				if (pathname.startsWith('/howto-demo')) return false;
				return true;
			},
			serialize: (item) => {
				const { pathname } = new URL(item.url);
				const slug = pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1];
				if (slug && postDates.has(slug)) {
					item.lastmod = postDates.get(slug);
				} else if (pathname.match(/^\/category\/([^/]+)\/?$/) && categoryDates.has(pathname.split("/")[2])) {
					item.lastmod = categoryDates.get(pathname.split("/")[2]);
				} else if ((pathname === '/' || pathname === '/blog/') && latestPost) {
					item.lastmod = latestPost;
				}
				return item;
			},
		}),
	],
});
