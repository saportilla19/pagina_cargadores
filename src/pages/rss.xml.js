import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../data/site.ts';

const BASE = import.meta.env.BASE_URL; // '/' or '/pagina_cargadores/'

export async function GET(context) {
  const posts = await getCollection('blog', ({ data }) => !data.draft && data.lang === 'en');
  return rss({
    title: `${site.name} — Home EV Charging`,
    description: site.description,
    site: context.site,
    items: posts
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => ({
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: `${BASE}blog/${post.id}/`.replace(/\/{2,}/g, '/'),
      })),
    customData: `<language>en-us</language>`,
  });
}
