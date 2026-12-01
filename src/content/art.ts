const baseUrl = import.meta.env.BASE_URL;

/**
 * Resolve a public artwork path against Vite's configured base. All scene data
 * uses root-like `/art/...` paths, which keeps content independent from deploy
 * location.
 */
export function artworkUrl(path: string): string {
  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}
