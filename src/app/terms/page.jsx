import { CONFIG } from 'src/config-global';

import { TermsView } from 'src/sections/legal/view/terms-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Terms and Conditions - ${CONFIG.site.name}` };

export default function Page() {
  return <TermsView />;
}
