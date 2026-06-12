import { getBlogSlugs } from 'src/actions/blog-ssr';

const SITE = process.env.NEXT_PUBLIC_CANONICAL_ORIGIN || 'https://ojaa.me';

const STATIC = ['', '/pricing/', '/about-us/', '/contact-us/', '/faqs/', '/terms/', '/privacy/', '/blogs/'];

export default async function sitemap() {
  const staticEntries = STATIC.map((path) => ({
    url: `${SITE}${path}`,
    changeFrequency: path === '/blogs/' ? 'daily' : 'weekly',
    priority: path === '' ? 1 : 0.8,
  }));

  let blogEntries = [];
  try {
    const slugs = await getBlogSlugs();
    const blogOrigin = process.env.NEXT_PUBLIC_BLOG_CANONICAL_ORIGIN || 'https://blogs.ojaa.me';
    blogEntries = (slugs || []).map((entry) => ({
      url: `${blogOrigin}/blogs/${entry.slug}/`,
      lastModified: entry.lastmod,
      changeFrequency: 'weekly',
      priority: 0.7,
    }));
  } catch {
    blogEntries = [];
  }

  return [...staticEntries, ...blogEntries];
}
