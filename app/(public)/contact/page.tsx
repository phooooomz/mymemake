import { db } from '@/lib/db'
import { trackPageView } from '@/lib/analytics'
import { headers } from 'next/headers'
import { MapPin, Mail } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ContactPage() {
  const h = await headers()
  await trackPageView({ path: '/contact', ip: h.get('x-real-ip'), userAgent: h.get('user-agent') })
  const profile = await db.profile.findFirst({ include: { links: true } })
  const emailLink = profile?.links.find((l) => l.icon === 'EMAIL' && l.isEnabled)

  return (
    <div className="mx-auto max-w-[480px] px-4 py-4">
      <h1 className="mb-2 text-3xl font-bold">ติดต่อ</h1>
      <p className="mb-6 text-text-muted">วิธีการติดต่อเจ้าของโปรไฟล์นี้</p>
      <section className="space-y-3 rounded-card border border-border bg-card p-6">
        {profile?.location && (
          <p className="flex items-center gap-2 text-sm text-text-secondary">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            {profile.location}
          </p>
        )}
        {emailLink && (
          <a
            href={emailLink.url}
            className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            {emailLink.title}
          </a>
        )}
        {!profile?.location && !emailLink && (
          <p className="text-sm text-text-muted">เพิ่มข้อมูลติดต่อได้ในหน้าผู้ดูแลระบบ</p>
        )}
      </section>
    </div>
  )
}
