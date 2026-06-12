import { NextResponse } from 'next/server';

import { getPosts } from 'src/actions/blog-ssr';

const SITE = process.env.NEXT_PUBLIC_CANONICAL_ORIGIN || 'https://ojaa.me';
const BLOG = process.env.NEXT_PUBLIC_BLOG_CANONICAL_ORIGIN || 'https://blogs.ojaa.me';

export async function GET() {
  const { posts } = await getPosts(1, 10);
  const lines = [
    '# Ojaa Me',
    '',
    '> All-in-one shop app for African retailers — sales, inventory, invoices, credit customers, analytics.',
    '',
    `Website: ${SITE}`,
    `App: ${process.env.NEXT_PUBLIC_APP_URL || 'https://app.ojaa.me'}`,
    '',
    '## Blog',
    '',
    ...posts.map((p) => `- ${p.title}: ${BLOG}/blogs/${p.slug}/`),
  ];

  return new NextResponse(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
