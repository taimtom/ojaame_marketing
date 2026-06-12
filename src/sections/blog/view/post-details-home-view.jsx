'use client';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { PostItem } from '../post-item';
import { PostDetailsHero } from '../post-details-hero';

// ----------------------------------------------------------------------

export function PostDetailsHomeView({ post, latestPosts }) {
  const bodyHtml = post?.body_html || post?.content || '';

  return (
    <>
      <PostDetailsHero
        title={post?.title ?? ''}
        author={post?.author}
        coverUrl={post?.coverUrl ?? ''}
        createdAt={post?.createdAt}
      />

      <Container
        maxWidth={false}
        sx={{ py: 3, mb: 5, borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}` }}
      >
        <CustomBreadcrumbs
          links={[
            { name: 'Home', href: '/' },
            { name: 'Blog', href: paths.blogs.root },
            { name: post?.title },
          ]}
          sx={{ maxWidth: 720, mx: 'auto' }}
        />
      </Container>

      <Container maxWidth={false}>
        <Stack sx={{ maxWidth: 720, mx: 'auto' }}>
          <Typography variant="subtitle1" sx={{ mb: 3, color: 'text.secondary' }}>
            {post?.description || post?.excerpt}
          </Typography>

          <Box
            className="blog-body"
            sx={{
              '& h2, & h3': { mt: 3, mb: 1.5 },
              '& p': { mb: 2, lineHeight: 1.8 },
              '& ul, & ol': { mb: 2, pl: 3 },
              '& li': { mb: 1, lineHeight: 1.8 },
              '& blockquote': {
                my: 2,
                pl: 2,
                borderLeft: '3px solid',
                borderColor: 'primary.main',
                color: 'text.secondary',
              },
              '& a': { color: 'primary.main' },
              '& img': { maxWidth: '100%', borderRadius: 1 },
            }}
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />

          {!!post?.tags?.length && (
            <Stack direction="row" flexWrap="wrap" spacing={1} sx={{ py: 3, mt: 3 }}>
              {post.tags.map((tag) => (
                <Chip key={tag} label={tag} variant="soft" />
              ))}
            </Stack>
          )}
        </Stack>
      </Container>

      {!!latestPosts?.length && (
        <Container sx={{ pb: 15 }}>
          <Typography variant="h4" sx={{ mb: 5 }}>
            Recent Posts
          </Typography>

          <Grid container spacing={3}>
            {latestPosts.slice(0, 4).map((latestPost) => (
              <Grid key={latestPost.id} xs={12} sm={6} md={4} lg={3}>
                <PostItem post={latestPost} />
              </Grid>
            ))}
          </Grid>
        </Container>
      )}
    </>
  );
}
