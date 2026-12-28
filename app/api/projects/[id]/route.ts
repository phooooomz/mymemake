import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { projectSchema } from '@/lib/validation'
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
  const parsed = projectSchema.partial().safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })

  const project = await db.project.update({
    where: { id },
    data: {
      name: parsed.data.name ?? undefined,
      description: parsed.data.description ?? undefined,
      imageUrl: parsed.data.imageUrl ?? undefined,
      projectUrl: parsed.data.projectUrl ?? undefined,
      githubUrl: parsed.data.githubUrl ?? undefined,
      sortOrder: parsed.data.sortOrder ?? undefined,
    },
  })
  return NextResponse.json({ project })
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await db.project.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
