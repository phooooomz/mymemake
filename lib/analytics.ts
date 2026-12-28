import { db } from './db'

export async function trackPageView(opts: {
  path: string
  ip?: string | null
  userAgent?: string | null
}) {
  try {
    await db.pageView.create({
      data: {
        path: opts.path,
        ip: opts.ip ?? null,
        userAgent: opts.userAgent ?? null,
      },
    })
  } catch {
    // analytics must not break the page
  }
}

export async function trackLinkClick(opts: {
  linkId: string
  ip?: string | null
  redirectUrl: string
}) {
  try {
    await db.link.update({
      where: { id: opts.linkId },
      data: { clickCount: { increment: 1 } },
    })
    await db.linkClick.create({
      data: { linkId: opts.linkId, ip: opts.ip ?? null },
    })
  } catch {
    // analytics must not break the click
  }
  return opts.redirectUrl
}
