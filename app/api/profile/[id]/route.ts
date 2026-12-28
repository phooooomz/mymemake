import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { profileSchema } from '@/lib/validation'
import { verifyCsrf } from '@/lib/csrf'

export const runtime = 'nodejs'

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!(await verifyCsrf(req as any)))
    return NextResponse.json({ error: 'CSRF token invalid' }, { status: 403 })

  let body
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  const parsed = profileSchema.partial().safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })

  const profile = await db.profile.update({
    where: { id },
    data: {
      name: parsed.data.name ?? undefined,
      username: parsed.data.username ?? undefined,
      bio: parsed.data.bio ?? undefined,
      location: parsed.data.location ?? undefined,
      onlineStatus: parsed.data.onlineStatus ?? undefined,
      siteTitle: parsed.data.siteTitle ?? undefined,
      siteDescription: parsed.data.siteDescription ?? undefined,
      seoTitle: parsed.data.seoTitle ?? undefined,
      seoDescription: parsed.data.seoDescription ?? undefined,
      ogImage: parsed.data.ogImage ?? undefined,
      favicon: parsed.data.favicon ?? undefined,
      accentColor: parsed.data.accentColor ?? undefined,
      footerText: parsed.data.footerText ?? undefined,
    },
  })
  return NextResponse.json({ profile })
}
