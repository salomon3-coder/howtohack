import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { CATEGORY_NAMES } from "./data/categories";

const blog = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
	schema: z.object({
		title: z.string(),
		seoTitle: z.string().max(60).optional(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		category: z.enum(CATEGORY_NAMES),
		tags: z.array(z.string()).default([]),
		image: z
			.object({
				url: z.string().url(),
				alt: z.string(),
				license: z.string().optional(),
				source: z.string().url().optional(),
			})
			.optional(),
		faq: z
			.array(
				z.object({
					question: z.string(),
					answer: z.string(),
				}),
			)
			.default([]),
		howToSteps: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
		/** slug (or name) of an entry in src/content/authors */
		author: z.string().default("howtohack-editorial"),
		authorBio: z.string().optional(),
	}),
});

const authors = defineCollection({
	// Files starting with "_" are templates and are not published.
	loader: glob({ pattern: "[^_]*.json", base: "./src/content/authors" }),
	schema: z.object({
		name: z.string(),
		slug: z.string(),
		type: z.enum(["person", "organization"]),
		jobTitle: z.string().optional(),
		bio: z.string(),
		/** Path under public/ or absolute URL */
		avatar: z.string().optional(),
		sameAs: z.array(z.string().url()).default([]),
		expertise: z.array(z.string()).default([]),
		email: z.string().optional(),
	}),
});

// Daily AI digest. One file per edition: src/content/news/YYYY-MM-DD-<main-topic>.md
const news = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
	schema: z.object({
		title: z.string(),
		seoTitle: z.string().max(60),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		/** e.g. "Claude (Anthropic)" */
		model: z.string(),
		aiGenerated: z.boolean().default(true),
		sources: z.array(z.object({ name: z.string(), url: z.string().url() })).min(3),
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog, authors, news };
