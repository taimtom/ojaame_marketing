import { CONFIG } from 'src/config-global';

import { FaqsView } from 'src/sections/faqs/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: `FAQs — ${CONFIG.site.name}`,
  description:
    'Answers to common questions about Ojaa Me — pricing, sales, inventory, invoices, staff access, and support.',
};

export default function Page() {
  return <FaqsView />;
}
