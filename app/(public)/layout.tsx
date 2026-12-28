import { Navbar } from '@/components/layout/Navbar'
import { FloatingTabbar } from '@/components/layout/FloatingTabbar'
import { Footer } from '@/components/layout/Footer'
import { db } from '@/lib/db'

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const profile = await db.profile.findFirst()
  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-28 pt-20">{children}</main>
      <Footer text={profile?.footerText ?? undefined} />
      <FloatingTabbar />
    </>
  )
}
