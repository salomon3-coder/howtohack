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
		author: z.string().default("HowToHack Editorial Team"),
		authorBio: z.string().optional(),
	}),
});

export const collections = { blog };
