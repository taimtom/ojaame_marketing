const SITE = process.env.NEXT_PUBLIC_CANONICAL_ORIGIN || 'https://ojaa.me';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
