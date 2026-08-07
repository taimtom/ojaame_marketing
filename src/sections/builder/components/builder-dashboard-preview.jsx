import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

export function BuilderDashboardPreview({ businessName, industry, preset }) {
  const theme = useTheme();
  const title = businessName?.trim() || 'Your Business';

  return (
    <Box
      sx={{
        width: '100%',
        borderRadius: 3,
        overflow: 'hidden',
        border: `1px solid ${alpha('#fff', 0.12)}`,
        boxShadow: `0 32px 80px ${alpha('#000', 0.35)}`,
        bgcolor: alpha(theme.palette.grey[900], 0.88),
        backdropFilter: 'blur(12px)',
        p: 3,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2.5 }}>
        {['#ff5f57', '#febc2e', '#28c840'].map((color) => (
          <Box key={color} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: color }} />
        ))}
        <Box sx={{ flex: 1 }} />
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.5) }}>
          {title} - {industry}
        </Typography>
      </Stack>

      <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
        {[
          { label: preset.revenueLabel, value: preset.revenueValue, color: 'success.main' },
          { label: preset.transactionsLabel, value: preset.transactionsValue, color: 'info.main' },
          { label: preset.topItemLabel, value: preset.topItemValue, color: 'warning.main' },
        ].map((item) => (
          <Box
            key={item.label}
            sx={{
              flex: 1,
              borderRadius: 1.5,
              p: 1.5,
              bgcolor: alpha('#fff', 0.05),
              border: `1px solid ${alpha('#fff', 0.07)}`,
            }}
          >
            <Typography variant="caption" sx={{ color: alpha('#fff', 0.45), display: 'block' }}>
              {item.label}
            </Typography>
            <Typography variant="subtitle2" sx={{ color: item.color, fontWeight: 700 }}>
              {item.value}
            </Typography>
          </Box>
        ))}
      </Stack>

      <Box
        sx={{
          borderRadius: 1.5,
          p: 2,
          bgcolor: alpha('#fff', 0.04),
          border: `1px solid ${alpha('#fff', 0.07)}`,
          mb: 2,
        }}
      >
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.55), mb: 1, display: 'block' }}>
          Cart preview
        </Typography>
        {preset.cartItems.map((item) => (
          <Stack key={item.name} direction="row" justifyContent="space-between" sx={{ py: 0.5 }}>
            <Typography variant="caption" sx={{ color: alpha('#fff', 0.75) }}>
              {item.name} x{item.qty}
            </Typography>
            <Typography variant="caption" sx={{ color: 'success.light', fontWeight: 600 }}>
              {item.price}
            </Typography>
          </Stack>
        ))}
      </Box>

      <Box
        sx={{
          borderRadius: 1.5,
          py: 1.5,
          textAlign: 'center',
          bgcolor: theme.palette.primary.main,
          cursor: 'default',
        }}
      >
        <Typography variant="subtitle2" sx={{ color: 'common.white', fontWeight: 700 }}>
          Complete Sale - {preset.checkoutValue}
        </Typography>
      </Box>
    </Box>
  );
}
