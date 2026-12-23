import { getCollection, type CollectionEntry } from "astro:content";

export type Edition = CollectionEntry<"news">;
export const NEWS_PAGE_SIZE = 10;

/** Published editions, newest first. */
export const getNews = async (): Promise<Edition[]> =>
	(await getCollection("news", ({ data }) => !data.draft)).sort(
		(a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || b.id.localeCompare(a.id),
	);

export const newsPath = (e: Edition) => `/ai-news/${e.id}/`;

/** UTC, so a date-only pubDate shows the same day wherever the site is built. */
export const formatNewsDate = (date: Date) =>
	new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(date);
