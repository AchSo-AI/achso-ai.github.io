import { getCollection } from 'astro:content';

export const postHref = (slug: string) => `/posts/${slug}/`;
export const formatDate = (date: Date) => new Intl.DateTimeFormat('sv-SE', {
  dateStyle: 'short', timeZone: 'Asia/Shanghai',
}).format(date);

export async function getPublishedPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const slugs = new Set<string>();
  for (const { data } of posts) {
    if (slugs.has(data.slug)) throw new Error(`Duplicate post slug: ${data.slug}`);
    slugs.add(data.slug);
  }
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
