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
const latestPost = [...postDates.values()].sort().at(-1);

// https://astro.build/config
export default defineConfig({
	site: 'https://howtohack.net',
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
				} else if ((pathname === '/' || pathname === '/blog/') && latestPost) {
					item.lastmod = latestPost;
				}
				return item;
			},
		}),
	],
});
