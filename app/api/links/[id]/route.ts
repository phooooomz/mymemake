import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { linkSchema } from '@/lib/validation'
import { verifyCsrf } from '@/lib/csrf'

export const runtime = 'nodejs'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const link = await db.link.findUnique({ where: { id } })
  if (!link) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ link })
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!(await verifyCsrf(req as any)))
    return NextResponse.json({ error: 'CSRF token invalid' }, { status: 403 })

  let body
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  const parsed = linkSchema.partial().safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })

  const existing = await db.link.findUnique({ where: { id } })
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const link = await db.link.update({
    where: { id },
    data: {
      title: parsed.data.title ?? undefined,
      description: parsed.data.description ?? undefined,
      url: parsed.data.url ?? undefined,
      icon: parsed.data.icon ?? undefined,
      customIcon: parsed.data.customIcon ?? undefined,
      isEnabled: parsed.data.isEnabled ?? undefined,
      isFeatured: parsed.data.isFeatured ?? undefined,
      sortOrder: parsed.data.sortOrder ?? undefined,
    },
  })
  return NextResponse.json({ link })
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const existing = await db.link.findUnique({ where: { id } })
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  await db.link.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
