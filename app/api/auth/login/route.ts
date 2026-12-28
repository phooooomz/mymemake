import { NextResponse } from 'next/server'
import { rateLimit, getIP } from '@/lib/rateLimit'
import { loginSchema } from '@/lib/validation'
import { comparePassword, createSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { verifyCsrf } from '@/lib/csrf'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  const ip = getIP(req as any)
  const limit = rateLimit(ip)
  if (!limit.allowed) {
    return NextResponse.json({ error: 'Too many requests. Try again later.' }, { status: 429 })
  }

  // Login CSRF hardening: ต้องมาจาก origin เดียวกันเท่านั้น
  if (!(await verifyCsrf(req as any))) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 })
  }

  let body
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = loginSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })
  }

  const { username, password } = parsed.data

  const user = await db.user.findUnique({ where: { username } })
  if (!user || !(await comparePassword(password, user.passwordHash))) {
    return NextResponse.json({ error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' }, { status: 401 })
  }

  await db.session.deleteMany({ where: { userId: user.id } })
  await createSession(user.id)

  return NextResponse.json({ ok: true, user: { id: user.id, username: user.username } })
}
