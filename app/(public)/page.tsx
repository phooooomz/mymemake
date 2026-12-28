import { db } from '@/lib/db'
import { trackPageView } from '@/lib/analytics'
import { headers } from 'next/headers'
import { ProfileCard } from '@/components/profile/ProfileCard'
import { SocialLinks } from '@/components/profile/SocialLinks'
import { ProjectList } from '@/components/profile/ProjectList'
import { MapPin, Mail } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const h = await headers()
  await trackPageView({ path: '/', ip: h.get('x-real-ip'), userAgent: h.get('user-agent') })

  const profile = await db.profile.findFirst({
    include: {
      links: { orderBy: { sortOrder: 'asc' } },
      projects: { orderBy: { sortOrder: 'asc' } },
    },
  })

  const enabledLinks = (profile?.links ?? []).filter((l) => l.isEnabled)
  const featured = enabledLinks.filter((l) => l.isFeatured)
  const projects = profile?.projects ?? []
  const emailLink = enabledLinks.find((l) => l.icon === 'EMAIL')

  return (
    <div className="mx-auto max-w-[480px] px-4 py-8">
      <section id="home" className="scroll-mt-4">
        <ProfileCard
          name={profile?.name ?? 'memake'}
          username={profile?.username ?? null}
          bio={profile?.bio ?? null}
          location={profile?.location ?? null}
          avatarUrl={profile?.avatarUrl ?? null}
          onlineStatus={profile?.onlineStatus ?? false}
        />
      </section>

      <section id="socials" className="mt-8 scroll-mt-4">
        <h2 className="sr-only">ช่องทางติดตาม</h2>
        {enabledLinks.length > 0 ? (
          <SocialLinks links={enabledLinks} />
        ) : (
          <p className="rounded-card border border-border bg-card p-8 text-center text-sm text-text-muted">
            ยังไม่มีลิงก์ เพิ่มได้ในหน้าผู้ดูแลระบบ
          </p>
        )}
      </section>

      <section id="about" className="mt-10 scroll-mt-4">
        <h2 className="mb-3 text-xl font-semibold">เกี่ยวกับฉัน</h2>
        <div className="rounded-card border border-border bg-card p-6">
          <p className="whitespace-pre-line leading-relaxed text-text-secondary">
            {profile?.bio || 'ยังไม่มีข้อมูล แก้ไขได้ในหน้าผู้ดูแลระบบ'}
          </p>
        </div>
      </section>

      <section id="projects" className="mt-10 scroll-mt-4">
        <h2 className="mb-3 text-xl font-semibold">โปรเจกต์เด่น</h2>
        <ProjectList projects={projects} />
      </section>

      <section id="contact" className="mt-10 scroll-mt-4">
        <h2 className="mb-3 text-xl font-semibold">ติดต่อ</h2>
        <div className="space-y-3 rounded-card border border-border bg-card p-6">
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
        </div>
      </section>
    </div>
  )
}
