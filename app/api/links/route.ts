import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { linkSchema } from '@/lib/validation'
import { verifyCsrf } from '@/lib/csrf'

export const runtime = 'nodejs'

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const profile = await db.profile.findFirst({
    include: { links: { orderBy: { sortOrder: 'asc' } } },
  })
  return NextResponse.json({ links: profile?.links ?? [] })
}

export async function POST(req: Request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const csrfOk = await verifyCsrf(req as any)
  if (!csrfOk) return NextResponse.json({ error: 'CSRF token invalid' }, { status: 403 })

  let body
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  const parsed = linkSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })

  const profile = await db.profile.findFirst()
  if (!profile) return NextResponse.json({ error: 'Profile not found' }, { status: 404 })

  const data = {
    title: parsed.data.title,
    description: parsed.data.description || null,
    url: parsed.data.url,
    icon: parsed.data.icon,
    customIcon: parsed.data.customIcon || null,
    isEnabled: parsed.data.isEnabled ?? true,
    isFeatured: parsed.data.isFeatured ?? false,
    sortOrder: parsed.data.sortOrder ?? 0,
    profileId: profile.id,
  }
  const link = await db.link.create({ data })
  return NextResponse.json({ link }, { status: 201 })
}
