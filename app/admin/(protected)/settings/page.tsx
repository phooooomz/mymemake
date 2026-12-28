import { db } from '@/lib/db'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function SettingsPage() {
  const session = await getSession()
  if (!session) redirect('/admin/login')

  const profile = await db.profile.findFirst()

  return (
    <div className="max-w-2xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-6">การตั้งค่าทั่วไป</h1>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-bold">รูปลักษณ์และ SEO</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-text-secondary block">ชื่อเว็บไซต์</label>
            <p className="text-text-primary">{profile?.siteTitle ?? 'My Bio Link'}</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-text-secondary block">คำอธิบายเว็บไซต์</label>
            <p className="text-text-primary">{profile?.siteDescription ?? '—'}</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-text-secondary block">สี Accent</label>
            <p className="text-text-primary">{profile?.accentColor ?? '#FFFFFF'}</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-text-secondary block">รูปภาพ Open Graph</label>
            <p className="text-text-primary text-sm truncate max-w-xs">{profile?.ogImage ?? '—'}</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-text-secondary block">Favicon</label>
            <p className="text-text-primary text-sm truncate max-w-xs">{profile?.favicon ?? '—'}</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-text-secondary block">ข้อความท้ายหน้า</label>
            <p className="text-text-primary">{profile?.footerText ?? '—'}</p>
          </div>
          <p className="text-xs text-text-muted">
            แก้ไขรายละเอียดเหล่านี้ได้ในหน้า จัดการโปรไฟล์
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
