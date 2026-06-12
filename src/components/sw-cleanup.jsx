'use client';

import { useEffect } from 'react';

const CLEANUP_KEY = 'ojaa_sw_cleanup_v1';

export function SwCleanup() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
    if (localStorage.getItem(CLEANUP_KEY)) return;

    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((reg) => reg.unregister());
    });

    if ('caches' in window) {
      caches.keys().then((keys) => {
        keys.forEach((key) => caches.delete(key));
      });
    }

    localStorage.setItem(CLEANUP_KEY, '1');
  }, []);

  return null;
}
