import { headers } from 'next/headers'

/**
 * CSRF protection via Origin verification.
 * State-changing requests must come from the same origin as this site.
 * Blocks cross-site form posts from foreign origins.
 */
export async function verifyCsrf(
  req: { headers: { get: (name: string) => string | null } },
  _bodyToken?: string | null,
): Promise<boolean> {
  const h = await headers()
  const origin = req.headers.get('origin')
  const host = h.get('host')
  if (!origin) {
    // Same-origin fetch/XHR from older browsers may omit Origin;
    // fall back to Referer host check.
    const referer = req.headers.get('referer')
    if (!referer) return false
    try {
      return new URL(referer).host === host
    } catch {
      return false
    }
  }
  if (!host) return false
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}
