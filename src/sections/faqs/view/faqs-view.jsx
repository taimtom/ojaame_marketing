'use client';

import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { FaqsHero } from '../faqs-hero';
import { FaqsList } from '../faqs-list';
import { FaqsForm } from '../faqs-form';
import { FaqsCategory } from '../faqs-category';

// ----------------------------------------------------------------------

export function FaqsView() {
  const [category, setCategory] = useState(null);

  const handleCategoryChange = useCallback((categoryId) => {
    setCategory((current) => (current === categoryId ? null : categoryId));
  }, []);

  return (
    <>
      <FaqsHero />

      <Container sx={{ pb: 10, pt: { xs: 10, md: 15 }, position: 'relative' }}>
        <FaqsCategory selected={category} onSelect={handleCategoryChange} />

        <Typography variant="h3" sx={{ my: { xs: 5, md: 10 } }}>
          Frequently asked questions
        </Typography>

        <Box
          gap={10}
          display="grid"
          gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
        >
          <FaqsList category={category} />

          <FaqsForm />
        </Box>
      </Container>
    </>
  );
}
