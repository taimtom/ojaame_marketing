import { CONFIG } from 'src/config-global';

import { PrivacyView } from 'src/sections/legal/view/privacy-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Privacy Policy - ${CONFIG.site.name}` };

export default function Page() {
  return <PrivacyView />;
}
