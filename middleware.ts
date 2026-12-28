import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const ADMIN_PREFIX = '/admin'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (!pathname.startsWith(ADMIN_PREFIX)) return NextResponse.next()

  const loginUrl = new URL('/admin/login', req.url)
  if (pathname === loginUrl.pathname) return NextResponse.next()

  const session = req.cookies.get('session')
  if (!session) return NextResponse.redirect(loginUrl)

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
