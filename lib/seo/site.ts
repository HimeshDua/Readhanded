export const siteName = 'Readhanded';
export const siteDescription =
  'Discover free public-domain books and read classic literature online without an account.';

const productionOrigin = 'https://readhanded.vercel.app';
const legacyHostname = 'librebooks.vercel.app';

function getSiteOrigin() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configuredUrl) return productionOrigin;

  try {
    const url = new URL(configuredUrl);
    // A leftover deployment setting must not point search engines at the redirecting host.
    if (url.hostname === legacyHostname) return productionOrigin;
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.origin;
  } catch {
    return productionOrigin;
  }

  return productionOrigin;
}

export const siteOrigin = getSiteOrigin();

export function siteUrl(path: string) {
  return new URL(path, siteOrigin).href;
}
