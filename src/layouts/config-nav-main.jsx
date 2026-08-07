import { paths } from 'src/routes/paths';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export const navData = [
  { title: 'Home', path: '/', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
  { title: 'Features', path: '/#features', icon: <Iconify width={22} icon="solar:star-bold-duotone" /> },
  { title: 'Pricing', path: '/#pricing', icon: <Iconify width={22} icon="solar:tag-price-bold-duotone" /> },
  {
    title: 'Mart',
    path: 'https://mart.ojaa.me',
    icon: <Iconify width={22} icon="solar:shop-2-bold-duotone" />,
  },
  { title: 'Blog', path: paths.blogs.root, icon: <Iconify width={22} icon="solar:document-text-bold-duotone" /> },
  { title: 'About', path: paths.about, icon: <Iconify width={22} icon="solar:info-circle-bold-duotone" /> },
  { title: 'Contact', path: '/#contact', icon: <Iconify width={22} icon="solar:phone-bold-duotone" /> },
];
