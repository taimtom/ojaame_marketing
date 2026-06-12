const BLOG_CANONICAL = process.env.NEXT_PUBLIC_BLOG_CANONICAL_ORIGIN || 'https://blogs.ojaa.me';
const SITE_URL = process.env.NEXT_PUBLIC_CANONICAL_ORIGIN || 'https://ojaa.me';

export function BlogPostingJsonLd({ post, slug }) {
  const url = `${BLOG_CANONICAL}/blogs/${slug}/`;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt || post.description,
    image: post.coverUrl || undefined,
    datePublished: post.createdAt,
    author: {
      '@type': 'Person',
      name: post.author?.name || 'Ojaa Me',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Ojaa Me',
      url: SITE_URL,
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
