import { db } from '@/lib/db'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { ProfileForm } from '@/components/admin/ProfileForm'

export default async function ProfilePage() {
  const session = await getSession()
  if (!session) redirect('/admin/login')

  const profile = await db.profile.findFirst()
  if (!profile) redirect('/admin/dashboard')

  const {
    id,
    name,
    username,
    bio,
    location,
    onlineStatus,
    siteTitle,
    siteDescription,
    seoTitle,
    seoDescription,
    ogImage,
    favicon,
    accentColor,
    footerText,
  } = profile

  return (
    <div className="mx-auto max-w-2xl px-2">
      <h1 className="mb-6 text-3xl font-bold">จัดการโปรไฟล์</h1>
      <ProfileForm
        profile={{
          id,
          name,
          username,
          bio,
          location,
          onlineStatus,
          siteTitle,
          siteDescription,
          seoTitle,
          seoDescription,
          ogImage,
          favicon,
          accentColor,
          footerText,
        }}
      />
    </div>
  )
}
