import { db } from '@/lib/db'
import { trackPageView } from '@/lib/analytics'
import { headers } from 'next/headers'
import { ProjectList } from '@/components/profile/ProjectList'

export const dynamic = 'force-dynamic'

export default async function ProjectsPage() {
  const h = await headers()
  await trackPageView({ path: '/projects', ip: h.get('x-real-ip'), userAgent: h.get('user-agent') })
  const profile = await db.profile.findFirst({
    include: { projects: { orderBy: { sortOrder: 'asc' } } },
  })

  return (
    <div className="mx-auto max-w-[480px] px-4 py-4">
      <h1 className="mb-2 text-3xl font-bold">โปรเจกต์เด่น</h1>
      <p className="mb-6 text-text-muted">ผลงานและโปรเจกต์ที่น่าสนใจ</p>
      <ProjectList
        projects={(profile?.projects ?? []).map((p) => ({
          id: p.id,
          name: p.name,
          description: p.description,
          imageUrl: p.imageUrl,
          projectUrl: p.projectUrl,
          githubUrl: p.githubUrl,
        }))}
      />
    </div>
  )
}
