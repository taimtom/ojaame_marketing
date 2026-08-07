import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';

import { BUILDER_INDUSTRIES } from '../utils/builder-industry-presets';

export function BuilderForm({ businessName, industry, onBusinessNameChange, onIndustryChange }) {
  return (
    <Stack spacing={2.5}>
      <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
        Enter your business details to preview your dashboard setup instantly.
      </Typography>

      <TextField
        label="Business name"
        value={businessName}
        onChange={(event) => onBusinessNameChange(event.target.value)}
        fullWidth
      />

      <TextField
        label="Industry"
        value={industry}
        onChange={(event) => onIndustryChange(event.target.value)}
        select
        fullWidth
      >
        {BUILDER_INDUSTRIES.map((item) => (
          <MenuItem key={item} value={item}>
            {item}
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  );
}
