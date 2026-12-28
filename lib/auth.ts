import { compare, hash } from 'bcryptjs'
import { cookies } from 'next/headers'
import { db } from './db'

const SESSION_SECRET = process.env.SESSION_SECRET || 'default-secret-change-me'
const SESSION_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

export async function hashPassword(password: string): Promise<string> {
  return hash(password, 12)
}

export async function comparePassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return compare(password, hash)
}

export function makeSessionToken(): string {
  const buf = crypto.getRandomValues(new Uint8Array(32))
  return Buffer.from(buf).toString('hex')
}

export async function createSession(userId: string): Promise<{ token: string }> {
  const token = makeSessionToken()
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000)
  await db.session.create({
    data: { token, userId, expiresAt },
  })
  ;(await cookies()).set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  })
  return { token }
}

export async function getSession(): Promise<{ userId: string } | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get('session')?.value
  if (!token) return null
  const session = await db.session.findUnique({
    where: { token },
    include: { user: true },
  })
  if (!session || session.expiresAt < new Date()) {
    if (session) await db.session.delete({ where: { id: session.id } })
    return null
  }
  return { userId: session.userId }
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies()
  const token = cookieStore.get('session')?.value
  if (token) await db.session.deleteMany({ where: { token } })
  cookieStore.delete('session')
}

export function requireAdmin(userId: string | null): string {
  if (!userId) throw new Error('Unauthorized')
  return userId
}

export { SESSION_SECRET }
