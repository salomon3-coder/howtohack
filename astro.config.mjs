// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

const BLOG_DIR = new URL('./src/content/blog/', import.meta.url);
const NEWS_DIR = new URL('./src/content/news/', import.meta.url);

/** slug -> ISO lastmod (updatedDate, falling back to pubDate) read from frontmatter. Drafts are skipped. */
function loadPostDates(dir) {
	const dates = new Map();
	for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
		const fm = readFileSync(new URL(file, dir), 'utf8').split(/^---\s*$/m)[1] ?? '';
		if (/^draft:\s*true/m.test(fm)) continue;
		const pick = (key) => fm.match(new RegExp(`^${key}:\\s*["']?([^"'\\r\\n]+)`, 'm'))?.[1];
		const raw = pick('updatedDate') ?? pick('pubDate');
		const d = raw ? new Date(raw) : null;
		if (d && !Number.isNaN(d.getTime())) dates.set(file.replace(/\.md$/, ''), d.toISOString());
	}
	return dates;
}

const postDates = loadPostDates(BLOG_DIR);
const newsDates = loadPostDates(NEWS_DIR);

/** category slug -> newest lastmod among its posts (slugs mirror src/data/categories.ts). */
const CATEGORY_SLUGS = { "Save Money & Energy": "save-money-energy", "Work From Home & Productivity": "work-from-home", "Tech Fixes": "tech-fixes", "Online Security": "online-security" };
const categoryDates = new Map();
for (const file of readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"))) {
	const cat = readFileSync(new URL(file, BLOG_DIR), "utf8").match(/^category:\s*"?([^"\r\n]+)/m)?.[1];
	const slug = CATEGORY_SLUGS[cat];
	const d = postDates.get(file.replace(/\.md$/, ""));
	if (slug && d && (!categoryDates.has(slug) || d > categoryDates.get(slug))) categoryDates.set(slug, d);
}
/**
 * Static page -> ISO lastmod from its own `updatedDate` constant. Git dates are not used: a CI build may
 * run on a shallow clone, where every file gets the date of the last commit.
 */
const pageDates = new Map();
for (const page of ['about', 'contact', 'editorial-policy', 'privacy', 'terms', 'ai-news']) {
	const file = page === 'ai-news' ? 'ai-news/index' : page;
	const source = readFileSync(new URL(`./src/pages/${file}.astro`, import.meta.url), 'utf8');
	const date = source.match(/^const updatedDate = "([^"]+)"/m)?.[1];
	if (!date) throw new Error(`src/pages/${file}.astro needs an updatedDate constant for the sitemap`);
	pageDates.set(`/${page}/`, new Date(date).toISOString());
}
const latestNews = [...newsDates.values()].sort().at(-1);
if (latestNews) pageDates.set('/ai-news/', latestNews);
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
				if (/^\/(blog|ai-news)\/page\/\d+\/?$/.test(pathname)) return false;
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
				} else if (newsDates.has(pathname.match(/^\/ai-news\/([^/]+)\/?$/)?.[1])) {
					item.lastmod = newsDates.get(pathname.split('/')[2]);
				} else if (pageDates.has(pathname)) {
					item.lastmod = pageDates.get(pathname);
				} else if ((pathname === '/' || pathname === '/blog/' || pathname.startsWith('/author/')) && latestPost) {
					item.lastmod = latestPost;
				}
				return item;
			},
		}),
	],
});
