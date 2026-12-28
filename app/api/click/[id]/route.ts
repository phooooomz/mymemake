import { NextResponse } from 'next/server'
import { trackLinkClick } from '@/lib/analytics'
import { getIP } from '@/lib/rateLimit'
import { db } from '@/lib/db'

export const runtime = 'nodejs'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const link = await db.link.findUnique({ where: { id } })
  if (!link || !link.isEnabled) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const redirectUrl = await trackLinkClick({ linkId: link.id, ip: getIP(_req as any), redirectUrl: link.url })
  return NextResponse.redirect(new URL(redirectUrl, _req.url))
}
