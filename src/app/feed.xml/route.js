import { NextResponse } from 'next/server';

import { getPosts } from 'src/actions/blog-ssr';

const BLOG_ORIGIN = process.env.NEXT_PUBLIC_BLOG_CANONICAL_ORIGIN || 'https://blogs.ojaa.me';
const SITE = process.env.NEXT_PUBLIC_CANONICAL_ORIGIN || 'https://ojaa.me';

export async function GET() {
  const { posts } = await getPosts(1, 50);
  const items = (posts || [])
    .map(
      (p) => `
    <item>
      <title><![CDATA[${p.title}]]></title>
      <link>${BLOG_ORIGIN}/blogs/${p.slug}/</link>
      <guid>${BLOG_ORIGIN}/blogs/${p.slug}/</guid>
      <description><![CDATA[${p.description || p.excerpt || ''}]]></description>
      <pubDate>${p.createdAt ? new Date(p.createdAt).toUTCString() : new Date().toUTCString()}</pubDate>
    </item>`
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Ojaa Me Blog</title>
    <link>${SITE}/blogs/</link>
    <description>Shop management tips and guides for African retailers</description>
    ${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
