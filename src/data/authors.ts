// Single source of truth for bylines, /author/<slug>/ pages and Article JSON-LD.
// To credit a real writer: set type "Person", their real name, bio, credentials and profile links.
export interface Author {
	slug: string;
	type: "Person" | "Organization";
	name: string;
	jobTitle?: string;
	bio: string;
	expertise: string[];
	sameAs: string[];
	email?: string;
}

export const AUTHORS: Record<string, Author> = {
	"howtohack-editorial": {
		slug: "howtohack-editorial",
		type: "Organization",
		name: "HowToHack Editorial Team",
		bio: "Practical guides for tech, online security, and productivity problems, written for non-technical readers. Corrections are reviewed and applied when readers report them.",
		expertise: ["Computers & phones", "Home networking & Wi-Fi", "Online account security", "Productivity software"],
		sameAs: [],
		email: "contact@howtohack.net",
	},
};

export const DEFAULT_AUTHOR = AUTHORS["howtohack-editorial"];

export function getAuthor(name?: string): Author {
	return Object.values(AUTHORS).find((a) => a.name === name) ?? DEFAULT_AUTHOR;
}

export const authorUrl = (a: Author) => `https://howtohack.net/author/${a.slug}/`;

export function authorSchema(a: Author) {
	return {
		"@type": a.type,
		name: a.name,
		url: authorUrl(a),
		...(a.jobTitle ? { jobTitle: a.jobTitle } : {}),
		...(a.sameAs.length ? { sameAs: a.sameAs } : {}),
	};
}
