/**
 * Prefix an internal route with Astro's configured `base` path so links work
 * seamlessly on both GitHub Pages (`/nfinternationalbd.com/...`) and custom domains (`/...`).
 */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}` || '/';
}
