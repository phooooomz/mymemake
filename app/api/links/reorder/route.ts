import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { verifyCsrf } from '@/lib/csrf'
import { z } from 'zod'

export const runtime = 'nodejs'

const reorderSchema = z.array(z.object({ id: z.string(), sortOrder: z.number().int() }))

export async function PATCH(req: Request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!(await verifyCsrf(req as any)))
    return NextResponse.json({ error: 'CSRF token invalid' }, { status: 403 })

  let body
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  const parsed = reorderSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })

  await Promise.all(
    parsed.data.map(({ id, sortOrder }) =>
      db.link.update({ where: { id }, data: { sortOrder } }),
    ),
  )
  return NextResponse.json({ ok: true })
}
