/**
 * Prefix a file in `public/` with the Vite base path.
 * GitHub Pages serves the site from the domain root,
 * so "/images/x.webp" becomes "/images/x.webp".
 */
const base = import.meta.env.BASE_URL

export function asset(path: string): string {
  return `${base}${path.replace(/^\//, '')}`
}
