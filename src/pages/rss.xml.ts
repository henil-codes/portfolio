import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPublishedPosts } from "../components/lib/blog";
import { SITE } from "../data/site";

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();

  return rss({
    title: `${SITE.name} — Blog`,
    description:
      "Debugging stories and lessons from building and running real software.",
    site: context.site!, // always set: `site` is defined in astro.confing.mjs
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}`,
      categories: post.data.tags,
    })),
  });
}
