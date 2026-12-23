import { getCollection, type CollectionEntry } from "astro:content";

type Post = CollectionEntry<"blog">;

const SHOWN = 4;
const MIN_SAME_CATEGORY = 3;
const MIN_INBOUND = 3;

const byId = (a: Post, b: Post) => a.id.localeCompare(b.id);
const tagsOf = (p: Post) => new Set(p.data.tags.map((t) => t.toLowerCase()));
const wordsOf = (p: Post) =>
	new Set(`${p.data.title} ${p.data.tags.join(" ")}`.toLowerCase().match(/[a-z]{4,}/g) ?? []);
const shared = <T>(a: Set<T>, b: Set<T>) => [...a].filter((x) => b.has(x)).length;
const daysApart = (a: Post, b: Post) => Math.abs(a.data.pubDate.getTime() - b.data.pubDate.getTime());
const sameCategory = (a: Post, b: Post) => a.data.category === b.data.category;

/** Same category +3, each shared tag +1. */
const score = (a: Post, b: Post) => (sameCategory(a, b) ? 3 : 0) + shared(tagsOf(a), tagsOf(b));

function buildGraph(posts: Post[]) {
	// Best score first; closest publication date breaks ties.
	const related = new Map(
		posts.map((p) => [
			p.id,
			posts
				.filter((q) => q.id !== p.id)
				.sort((a, b) => score(p, b) - score(p, a) || daysApart(p, a) - daysApart(p, b) || byId(a, b))
				.slice(0, SHOWN),
		]),
	);
	const bodyLinks = new Map(
		posts.map((p) => [p.id, new Set([...(p.body ?? "").matchAll(/\]\(\/blog\/([^)/]+)\/?\)/g)].map((m) => m[1]))]),
	);
	const linksTo = (from: Post, to: Post) =>
		from.id !== to.id && (bodyLinks.get(from.id)!.has(to.id) || related.get(from.id)!.some((r) => r.id === to.id));
	const inbound = (to: Post) => posts.filter((from) => linksTo(from, to)).length;

	/** Swaps `needy` into the lowest-scoring slot of `donor` that can be given up. */
	const donate = (donor: Post, needy: Post) => {
		const list = related.get(donor.id)!;
		for (let i = list.length - 1; i >= 0; i--) {
			const next = list.with(i, needy);
			const reachable = posts.filter((q) => q.id !== donor.id && sameCategory(q, donor)).length;
			if (next.filter((q) => sameCategory(q, donor)).length < Math.min(MIN_SAME_CATEGORY, reachable)) continue;
			const stillLinked = bodyLinks.get(donor.id)!.has(list[i].id);
			if (!stillLinked && inbound(list[i]) <= MIN_INBOUND) continue;
			related.set(donor.id, next);
			return true;
		}
		return false;
	};

	// Every post needs MIN_INBOUND links. Donors come from its own category first; a category with too
	// few posts borrows from the others, starting with the donor whose title and tags are closest.
	for (const needy of posts) {
		const donors = posts
			.filter((d) => d.id !== needy.id && !linksTo(d, needy))
			.sort(
				(a, b) =>
					Number(sameCategory(b, needy)) - Number(sameCategory(a, needy)) ||
					shared(wordsOf(b), wordsOf(needy)) - shared(wordsOf(a), wordsOf(needy)) ||
					daysApart(a, needy) - daysApart(b, needy) ||
					byId(a, b),
			);
		for (const donor of donors) {
			if (inbound(needy) >= MIN_INBOUND) break;
			donate(donor, needy);
		}
	}
	return related;
}

let graph: Promise<Map<string, Post[]>> | undefined;

/** The "Related guides" of a post. The graph is computed once per build. */
export async function getRelated(post: Post): Promise<Post[]> {
	graph ??= getCollection("blog", ({ data }) => !data.draft).then((posts) => buildGraph(posts.sort(byId)));
	return (await graph).get(post.id) ?? [];
}
