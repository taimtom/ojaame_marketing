const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8004';

// Always fetch fresh posts from the API. Long-lived fetch cache caused empty lists
// and stale HTML after publishing or editing in admin.
const fetchOptions = { cache: 'no-store' };

function mapListItem(post) {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    description: post.excerpt,
    excerpt: post.excerpt,
    coverUrl: post.cover_image_url || '',
    author: { name: post.author_name },
    createdAt: post.published_at,
    tags: post.tags || [],
    totalViews: 0,
    totalShares: 0,
    totalComments: 0,
    totalFavorites: 0,
    favoritePerson: [],
  };
}

function mapDetail(post) {
  return {
    ...mapListItem(post),
    content: post.body_html,
    body_html: post.body_html,
    seo_title: post.seo_title,
    seo_description: post.seo_description,
    publish: 'published',
  };
}

export async function getPosts(page = 1, pageSize = 50) {
  const res = await fetch(`${API_BASE}/api/blog/posts?page=${page}&page_size=${pageSize}`, fetchOptions);
  if (!res.ok) {
    return { posts: [] };
  }
  const data = await res.json();
  return { posts: (data.posts || []).map(mapListItem) };
}

export async function getPost(slug) {
  const res = await fetch(`${API_BASE}/api/blog/posts/${encodeURIComponent(slug)}`, fetchOptions);
  if (!res.ok) {
    return { post: null };
  }
  const post = await res.json();
  return { post: mapDetail(post) };
}

export async function getLatestPosts(currentSlug, limit = 4) {
  const { posts } = await getPosts(1, limit + 1);
  const latestPosts = posts.filter((p) => p.slug !== currentSlug).slice(0, limit);
  return { latestPosts };
}

export async function getBlogSlugs() {
  const res = await fetch(`${API_BASE}/api/blog/sitemap-data`, fetchOptions);
  if (!res.ok) {
    return [];
  }
  return res.json();
}
