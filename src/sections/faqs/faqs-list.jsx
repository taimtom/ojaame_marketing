import { useMemo } from 'react';

import Accordion from '@mui/material/Accordion';
import Typography from '@mui/material/Typography';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';

import { _faqs } from 'src/_mock';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function FaqsList({ category }) {
  const items = useMemo(
    () => (category ? _faqs.filter((item) => item.category === category) : _faqs),
    [category]
  );

  if (!items.length) {
    return (
      <Typography variant="body2" color="text.secondary">
        No questions in this category yet.
      </Typography>
    );
  }

  return (
    <div>
      {items.map((accordion) => (
        <Accordion key={accordion.id} defaultExpanded={accordion.id === items[0]?.id}>
          <AccordionSummary expandIcon={<Iconify icon="eva:arrow-ios-downward-fill" />}>
            <Typography variant="subtitle1">{accordion.heading}</Typography>
          </AccordionSummary>

          <AccordionDetails>
            <Typography color="text.secondary">{accordion.detail}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
