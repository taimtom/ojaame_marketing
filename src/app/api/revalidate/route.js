import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');
  const slug = searchParams.get('slug');

  const expectedSecret = process.env.REVALIDATE_SECRET || '';
  if (!expectedSecret || !secret || secret !== expectedSecret) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
  }

  revalidatePath('/blogs', 'layout');
  revalidatePath('/blogs');
  if (slug) {
    revalidatePath(`/blogs/${slug}`);
  }
  revalidatePath('/sitemap.xml');

  return NextResponse.json({ revalidated: true, slug: slug || null });
}
