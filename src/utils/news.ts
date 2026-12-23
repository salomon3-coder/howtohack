import { getCollection, type CollectionEntry } from "astro:content";

export type Edition = CollectionEntry<"news">;
export const NEWS_PAGE_SIZE = 10;

/** Published editions, newest first. */
export const getNews = async (): Promise<Edition[]> =>
	(await getCollection("news", ({ data }) => !data.draft)).sort(
		(a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || b.id.localeCompare(a.id),
	);

export const newsPath = (e: Edition) => `/ai-news/${e.id}/`;

const dayFormat = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/**
 * The edition's day comes from its file name (YYYY-MM-DD-topic), not from pubDate: an edition published
 * in the evening in Chile already has the next day's date in UTC.
 */
export const editionDay = (e: Edition) => e.id.slice(0, 10);
export const editionDate = (e: Edition) => dayFormat.format(new Date(editionDay(e)));
export const formatNewsDate = (date: Date) => dayFormat.format(date);
