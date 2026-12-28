import { db } from '@/lib/db'
import { trackPageView } from '@/lib/analytics'
import { headers } from 'next/headers'
import { SocialLinks } from '@/components/profile/SocialLinks'

export const dynamic = 'force-dynamic'

export default async function SocialsPage() {
  const h = await headers()
  await trackPageView({ path: '/socials', ip: h.get('x-real-ip'), userAgent: h.get('user-agent') })
  const profile = await db.profile.findFirst({
    include: { links: { orderBy: { sortOrder: 'asc' } } },
  })
  const links = (profile?.links ?? []).filter((l) => l.isEnabled)

  return (
    <div className="mx-auto max-w-[480px] px-4 py-4">
      <h1 className="mb-2 text-3xl font-bold">ช่องทางติดตาม</h1>
      <p className="mb-6 text-text-muted">ลิงก์โซเชียลมีเดียทั้งหมด</p>
      {links.length > 0 ? (
        <SocialLinks links={links} />
      ) : (
        <p className="rounded-card border border-border bg-card p-12 text-center text-text-muted">
          ยังไม่มีลิงก์โซเชียลมีเดีย
        </p>
      )}
    </div>
  )
}
