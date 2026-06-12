import { CONFIG } from 'src/config-global';
import { getPost, getLatestPosts, getBlogSlugs } from 'src/actions/blog-ssr';

import { PostDetailsHomeView } from 'src/sections/blog/view';
import { BlogPostingJsonLd } from 'src/components/blog/blog-posting-jsonld';

// ----------------------------------------------------------------------

const BLOG_CANONICAL = process.env.NEXT_PUBLIC_BLOG_CANONICAL_ORIGIN || 'https://blogs.ojaa.me';

export async function generateMetadata({ params }) {
  const { slug } = params;
  const { post } = await getPost(slug);
  if (!post) {
    return { title: `Blog — ${CONFIG.site.name}` };
  }
  const title = post.seo_title || post.title;
  const description = post.seo_description || post.excerpt || post.description;
  const canonical = `${BLOG_CANONICAL}/blogs/${slug}/`;
  return {
    title: `${title} — ${CONFIG.site.name}`,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: 'article',
      url: canonical,
      images: post.coverUrl ? [{ url: post.coverUrl }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: post.coverUrl ? [post.coverUrl] : [],
    },
  };
}

export const dynamic = 'force-dynamic';

export default async function Page({ params }) {
  const { slug } = params;
  const { post } = await getPost(slug);
  const { latestPosts } = await getLatestPosts(slug);

  if (!post) {
    return null;
  }

  return (
    <>
      <BlogPostingJsonLd post={post} slug={slug} />
      <PostDetailsHomeView post={post} latestPosts={latestPosts} />
    </>
  );
}

export async function generateStaticParams() {
  try {
    const entries = await getBlogSlugs();
    return (entries || []).map((entry) => ({ slug: entry.slug }));
  } catch {
    return [];
  }
}
