import { db } from '@/lib/db'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { ProjectList } from '@/components/admin/ProjectList'

export default async function ProjectsPage() {
  const session = await getSession()
  if (!session) redirect('/admin/login')

  const profile = await db.profile.findFirst()
  const projects = profile
    ? await db.project.findMany({ where: { profileId: profile.id }, orderBy: { sortOrder: 'asc' } })
    : []

  return (
    <div className="max-w-4xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-6">จัดการโปรเจกต์</h1>
      <ProjectList projects={projects as any} />
    </div>
  )
}
