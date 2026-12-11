import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

// Hero images downloaded by scripts/fetch-hero-images.mjs (src/assets/heroes/<slug>.jpg).
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/heroes/*.jpg", { eager: true });
const bySlug = new Map(
	Object.entries(files).map(([path, mod]) => [path.split("/").pop()!.replace(/\.jpg$/, ""), mod.default]),
);

export interface ResponsiveImage {
	src: string;
	srcset: string;
}

/** Self-hosted, resized WebP for a post's hero, or null when not downloaded (caller falls back to the remote URL). */
export async function localHero(slug: string, widths: number[], aspect?: number): Promise<ResponsiveImage | null> {
	const img = bySlug.get(slug);
	if (!img) return null;
	const variants = await Promise.all(
		widths.map((width) =>
			getImage({
				src: img,
				width,
				...(aspect ? { height: Math.round(width / aspect), fit: "cover" as const } : {}),
				format: "webp",
				quality: 72,
			}),
		),
	);
	return {
		src: variants.at(-1)!.src,
		srcset: variants.map((v, i) => `${v.src} ${widths[i]}w`).join(", "),
	};
}

/** 1200x630 JPEG crop for Open Graph / Twitter cards, or null. */
export async function localOgImage(slug: string): Promise<string | null> {
	const img = bySlug.get(slug);
	if (!img) return null;
	const og = await getImage({ src: img, width: 1200, height: 630, fit: "cover", format: "jpg", quality: 80 });
	return og.src;
}
