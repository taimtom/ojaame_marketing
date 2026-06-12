'use client';

import { useEffect } from 'react';

import { useRouter } from 'src/routes/hooks';

// ----------------------------------------------------------------------

export function HashRedirect({ hash }) {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/#${hash.replace(/^#/, '')}`);
  }, [hash, router]);

  return null;
}
