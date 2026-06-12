import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

export function LegalPage({ title, lastUpdated, sections }) {
  return (
    <Container sx={{ py: { xs: 8, md: 12 }, maxWidth: 'md' }}>
      <Typography variant="h2" sx={{ mb: 1, fontWeight: 800 }}>
        {title}
      </Typography>

      {lastUpdated && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 5 }}>
          Last updated: {lastUpdated}
        </Typography>
      )}

      <Stack spacing={4}>
        {sections.map((section) => (
          <Box key={section.title}>
            <Typography variant="h5" sx={{ mb: 1.5, fontWeight: 700 }}>
              {section.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ whiteSpace: 'pre-line', lineHeight: 1.9 }}>
              {section.content}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Container>
  );
}
