import { NextResponse } from 'next/server'
import { destroySession } from '@/lib/auth'
import { cookies } from 'next/headers'

export const runtime = 'nodejs'

export async function POST() {
  await destroySession()
  return NextResponse.json({ ok: true })
}
