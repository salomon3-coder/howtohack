// Authors live in src/content/authors/<slug>.json. This module resolves bylines and builds their JSON-LD.
import { getCollection, type CollectionEntry } from "astro:content";

export type Author = CollectionEntry<"authors">["data"];
export const DEFAULT_AUTHOR_SLUG = "howtohack-editorial";

export const getAuthors = async (): Promise<Author[]> => (await getCollection("authors")).map((a) => a.data);

/** Author by slug or by name; falls back to the editorial team. */
export async function getAuthor(ref?: string): Promise<Author> {
	const authors = await getAuthors();
	return authors.find((a) => a.slug === ref || a.name === ref) ?? authors.find((a) => a.slug === DEFAULT_AUTHOR_SLUG)!;
}

export const authorUrl = (a: Author) => `https://howtohack.net/author/${a.slug}/`;

export function authorSchema(a: Author) {
	return {
		"@type": a.type === "person" ? "Person" : "Organization",
		name: a.name,
		url: authorUrl(a),
		...(a.jobTitle ? { jobTitle: a.jobTitle } : {}),
		...(a.avatar ? { image: new URL(a.avatar, "https://howtohack.net").toString() } : {}),
		...(a.sameAs.length ? { sameAs: a.sameAs } : {}),
	};
}
