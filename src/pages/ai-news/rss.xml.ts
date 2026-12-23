import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getNews, newsPath } from "../../utils/news";

export async function GET(context: APIContext) {
	return rss({
		title: "HowToHack AI News",
		description: "A daily digest of AI news, written by an AI model from linked sources.",
		site: context.site!,
		items: (await getNews()).slice(0, 30).map((e) => ({
			title: e.data.title,
			description: e.data.description,
			pubDate: e.data.pubDate,
			link: newsPath(e),
		})),
		customData: "<language>en-us</language>",
	});
}
