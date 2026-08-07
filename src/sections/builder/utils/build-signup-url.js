import { CONFIG } from 'src/config-global';

function toBase64Url(value) {
  if (typeof window === 'undefined') return '';
  const utf8 = encodeURIComponent(value).replace(/%([0-9A-F]{2})/g, (_, p1) =>
    String.fromCharCode(Number.parseInt(p1, 16))
  );
  return btoa(utf8).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function buildSignupUrl(payload) {
  const encoded = toBase64Url(JSON.stringify(payload));
  if (!encoded) return CONFIG.app.signUp;
  return `${CONFIG.app.url}/setup/prefill?d=${encoded}`;
}
