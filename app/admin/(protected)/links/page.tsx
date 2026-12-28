import { db } from '@/lib/db'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { LinkList } from '@/components/admin/LinkList'

export default async function LinksPage() {
  const session = await getSession()
  if (!session) redirect('/admin/login')

  const profile = await db.profile.findFirst()
  const links = profile
    ? await db.link.findMany({
        where: { profileId: profile.id },
        orderBy: { sortOrder: 'asc' },
        select: {
          id: true, title: true, description: true, url: true, icon: true,
          isEnabled: true, isFeatured: true, sortOrder: true,
        },
      })
    : []

  return (
    <div className="mx-auto max-w-4xl px-2">
      <h1 className="mb-6 text-3xl font-bold">จัดการลิงก์</h1>
      <LinkList initialLinks={links} />
    </div>
  )
}
