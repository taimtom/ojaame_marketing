import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import ListItemButton from '@mui/material/ListItemButton';

import { useBoolean } from 'src/hooks/use-boolean';

import { FAQ_CATEGORIES } from 'src/_mock';

import { maxLine } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function FaqsCategory({ selected, onSelect }) {
  const nav = useBoolean();

  const renderMobile = (
    <>
      <Box
        sx={{
          p: 2,
          top: 0,
          left: 0,
          width: 1,
          position: 'absolute',
          display: { xs: 'block', md: 'none' },
          borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}`,
        }}
      >
        <Button startIcon={<Iconify icon="solar:list-bold" />} onClick={nav.onTrue}>
          Categories
        </Button>
      </Box>

      <Drawer open={nav.value} onClose={nav.onFalse}>
        <Box gap={1} display="grid" gridTemplateColumns="repeat(2, 1fr)" sx={{ p: 1 }}>
          {FAQ_CATEGORIES.map((category) => (
            <CardMobile
              key={category.id}
              category={category}
              selected={selected === category.id}
              onSelect={() => {
                onSelect?.(category.id);
                nav.onFalse();
              }}
            />
          ))}
        </Box>
      </Drawer>
    </>
  );

  const renderDesktop = (
    <Box
      gap={3}
      display={{ xs: 'none', md: 'grid' }}
      gridTemplateColumns={{ md: 'repeat(3, 1fr)', lg: 'repeat(6, 1fr)' }}
    >
      {FAQ_CATEGORIES.map((category) => (
        <CardDesktop
          key={category.id}
          category={category}
          selected={selected === category.id}
          onSelect={() => onSelect?.(category.id)}
        />
      ))}
    </Box>
  );

  return (
    <>
      {renderMobile}
      {renderDesktop}
    </>
  );
}

function CardDesktop({ category, selected, onSelect }) {
  const theme = useTheme();

  return (
    <Paper
      variant="outlined"
      onClick={onSelect}
      sx={{
        p: 3,
        borderRadius: 2,
        bgcolor: selected ? 'action.selected' : 'unset',
        cursor: 'pointer',
        textAlign: 'center',
        borderColor: selected ? 'primary.main' : undefined,
        '&:hover': { bgcolor: 'background.paper', boxShadow: theme.customShadows.z20 },
      }}
    >
      <Avatar
        alt={category.label}
        src={category.icon}
        sx={{
          mb: 2,
          width: 80,
          height: 80,
          mx: 'auto',
        }}
      />

      <Typography
        variant="subtitle2"
        sx={{ ...maxLine({ line: 2, persistent: theme.typography.subtitle2 }) }}
      >
        {category.label}
      </Typography>
    </Paper>
  );
}

// ----------------------------------------------------------------------

function CardMobile({ category, selected, onSelect }) {
  return (
    <ListItemButton
      onClick={onSelect}
      sx={{
        py: 2,
        maxWidth: 140,
        borderRadius: 1,
        textAlign: 'center',
        alignItems: 'center',
        typography: 'subtitle2',
        flexDirection: 'column',
        justifyContent: 'center',
        bgcolor: selected ? 'action.selected' : 'background.neutral',
      }}
    >
      <Avatar alt={category.label} src={category.icon} sx={{ width: 48, height: 48, mb: 1 }} />

      {category.label}
    </ListItemButton>
  );
}
