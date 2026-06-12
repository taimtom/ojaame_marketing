import { CONFIG } from 'src/config-global';
import { getPosts } from 'src/actions/blog-ssr';

import { PostListHomeView } from 'src/sections/blog/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: `Blog — ${CONFIG.site.name}`,
  description:
    'Tips, guides, and insights for Nigerian retailers — inventory, sales, shop management, and growing your business with Ojaa Me.',
};

export const dynamic = 'force-dynamic';

export default async function Page() {
  const { posts } = await getPosts();

  return <PostListHomeView posts={posts} />;
}
