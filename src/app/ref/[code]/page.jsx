'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.ojaa.me';

export default function ReferralRedirectPage() {
  const params = useParams();
  const code = params?.code;

  useEffect(() => {
    if (code) {
      window.location.replace(`${APP_URL}/ref/${code}`);
    }
  }, [code]);

  return null;
}
