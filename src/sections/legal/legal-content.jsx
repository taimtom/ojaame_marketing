import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

export function LegalContent({ title, lastUpdated, children }) {
  return (
    <Container sx={{ pb: 10, pt: { xs: 10, md: 12 } }}>
      <Stack spacing={1} sx={{ mb: 5 }}>
        <Typography variant="h2">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          Last updated: {lastUpdated}
        </Typography>
      </Stack>

      <Box
        sx={{
          maxWidth: 800,
          '& h3': { typography: 'h5', mt: 4, mb: 1.5 },
          '& p': { typography: 'body1', color: 'text.secondary', lineHeight: 1.9, mb: 2 },
          '& ul': { pl: 3, mb: 2, color: 'text.secondary', lineHeight: 1.9 },
          '& li': { mb: 0.75 },
        }}
      >
        {children}
      </Box>
    </Container>
  );
}
