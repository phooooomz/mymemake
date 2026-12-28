import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { projectSchema } from '@/lib/validation'
import { verifyCsrf } from '@/lib/csrf'

export const runtime = 'nodejs'

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const profile = await db.profile.findFirst({
    include: { projects: { orderBy: { sortOrder: 'asc' } } },
  })
  return NextResponse.json({ projects: profile?.projects ?? [] })
}

export async function POST(req: Request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!(await verifyCsrf(req as any)))
    return NextResponse.json({ error: 'CSRF token invalid' }, { status: 403 })

  let body
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  const parsed = projectSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })

  const profile = await db.profile.findFirst()
  if (!profile) return NextResponse.json({ error: 'Profile not found' }, { status: 404 })

  const project = await db.project.create({
    data: {
      name: parsed.data.name,
      description: parsed.data.description || null,
      imageUrl: parsed.data.imageUrl || null,
      projectUrl: parsed.data.projectUrl || null,
      githubUrl: parsed.data.githubUrl || null,
      sortOrder: parsed.data.sortOrder ?? 0,
      profileId: profile.id,
    },
  })
  return NextResponse.json({ project }, { status: 201 })
}
