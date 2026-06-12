import { HomeView } from 'src/sections/home/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Ojaa Me — All-in-One Shop App for African Businesses',
  description:
    'Ojaa Me is the fastest, easiest shop app for retail shops, service providers and restaurants. Manage sales, inventory, invoices, credit customers and analytics — all in one place.',
  openGraph: {
    title: 'Ojaa Me — All-in-One Shop App for African Businesses',
    description:
      'Manage sales, inventory, invoices, credit customers and analytics. Process a sale in under 30 seconds.',
    type: 'website',
  },
};

export default function Page() {
  return <HomeView />;
}
