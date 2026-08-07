'use client';

import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import { alpha, useTheme } from '@mui/material/styles';

import { Iconify } from 'src/components/iconify';

import { BuilderForm } from './components/builder-form';
import { BuilderDashboardPreview } from './components/builder-dashboard-preview';
import { buildSignupUrl } from './utils/build-signup-url';
import { getIndustryPreset } from './utils/builder-industry-presets';

const INDUSTRY_PREFILL_MAP = {
  Retail: { primaryIndustry: 'Retail trade', subIndustry: 'General retail', exactBusiness: 'Retail store' },
  Restaurant: {
    primaryIndustry: 'Hospitality',
    subIndustry: 'Food service',
    exactBusiness: 'Restaurant',
  },
  Wholesale: {
    primaryIndustry: 'Trade',
    subIndustry: 'Wholesale trade',
    exactBusiness: 'Wholesale distribution',
  },
  Services: {
    primaryIndustry: 'Services',
    subIndustry: 'Professional services',
    exactBusiness: 'Service business',
  },
  Healthcare: {
    primaryIndustry: 'Healthcare',
    subIndustry: 'Healthcare services',
    exactBusiness: 'Pharmacy',
  },
  Other: {
    primaryIndustry: 'Trade',
    subIndustry: 'General commerce',
    exactBusiness: 'General business',
  },
};

export function HomeBuilder() {
  const theme = useTheme();
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState('Retail');

  const preset = useMemo(() => getIndustryPreset(industry), [industry]);
  const signupUrl = useMemo(
    () => {
      const industryMap = INDUSTRY_PREFILL_MAP[industry] || INDUSTRY_PREFILL_MAP.Other;
      return (
      buildSignupUrl({
        v: 1,
        companyName: businessName.trim(),
        storeName: businessName.trim(),
        primaryIndustry: industryMap.primaryIndustry,
        subIndustry: industryMap.subIndustry,
        exactBusiness: industryMap.exactBusiness,
        sourceIndustry: industry,
        builderPrefill: true,
        builderCompletedAt: new Date().toISOString(),
      })
      );
    },
    [businessName, industry]
  );

  return (
    <Box
      id="builder"
      sx={{
        py: { xs: 8, md: 10 },
        background: `linear-gradient(180deg, ${alpha(theme.palette.grey[900], 0.03)} 0%, transparent 100%)`,
        scrollMarginTop: 72,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid xs={12} md={5}>
            <Card sx={{ p: { xs: 2.5, md: 3.5 }, borderRadius: 3 }}>
              <Stack spacing={3}>
                <Box>
                  <Typography
                    variant="overline"
                    sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: 1.2 }}
                  >
                    Try Ojaame instantly
                  </Typography>
                  <Typography variant="h4" sx={{ mt: 1, mb: 1.5, fontWeight: 800 }}>
                    Build your dashboard before signup
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Start with your business name and industry. In a few seconds your dashboard
                    preview is ready, then you can save it and go live.
                  </Typography>
                </Box>

                <BuilderForm
                  businessName={businessName}
                  industry={industry}
                  onBusinessNameChange={setBusinessName}
                  onIndustryChange={setIndustry}
                />

                <Button
                  component="a"
                  href={signupUrl}
                  size="large"
                  variant="contained"
                  endIcon={<Iconify icon="eva:arrow-forward-fill" />}
                >
                  Save my store
                </Button>
              </Stack>
            </Card>
          </Grid>

          <Grid xs={12} md={7}>
            <BuilderDashboardPreview businessName={businessName} industry={industry} preset={preset} />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
