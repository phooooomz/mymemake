import { db } from '@/lib/db'
import { trackPageView } from '@/lib/analytics'
import { headers } from 'next/headers'

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const h = await headers()
  await trackPageView({ path: '/about', ip: h.get('x-real-ip'), userAgent: h.get('user-agent') })
  const profile = await db.profile.findFirst()

  return (
    <div className="mx-auto max-w-[480px] px-4 py-4">
      <h1 className="mb-2 text-3xl font-bold">เกี่ยวกับฉัน</h1>
      <p className="mb-6 text-text-muted">ข้อมูลเพิ่มเติมเกี่ยวกับเจ้าของโปรไฟล์นี้</p>
      <section className="rounded-card border border-border bg-card p-6">
        <p className="whitespace-pre-line leading-relaxed text-text-secondary">
          {profile?.bio || 'ยังไม่มีข้อมูลเกี่ยวกับฉัน ตั้งค่าได้ในหน้าผู้ดูแลระบบ'}
        </p>
      </section>
    </div>
  )
}
