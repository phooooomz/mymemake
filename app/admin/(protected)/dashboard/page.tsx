import { db } from '@/lib/db'
import { getSession } from '@/lib/auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, Link as LinkIcon, Eye, TrendingUp } from 'lucide-react'

export default async function DashboardPage() {
  const profile = await db.profile.findFirst()
  const [totalLinksRes, activeLinksRes, totalViewsRes, totalClicksRes, recentLinks, recentViews] =
    await Promise.all([
      db.link.count({ where: { profileId: profile?.id ?? '' } }),
      db.link.count({ where: { profileId: profile?.id ?? '', isEnabled: true } }),
      db.pageView.count(),
      db.link.aggregate({ where: { profileId: profile?.id ?? '' }, _sum: { clickCount: true } }),
      db.link.findMany({ where: { profileId: profile?.id ?? '' }, orderBy: { clickCount: 'desc' }, take: 5 }),
      db.pageView.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
    ])

  const totalLinks = totalLinksRes
  const activeLinks = activeLinksRes
  const totalViews = totalViewsRes
  const totalClicks = totalClicksRes._sum.clickCount ?? 0

  const stat = (title: string, value: number | bigint, Icon: React.ElementType, desc: string) => (
    <Card key={title}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-text-muted">{title}</CardTitle>
        <Icon className="h-4 w-4 text-text-muted" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-text-primary">{value}</div>
        <p className="text-xs text-text-muted">{desc}</p>
      </CardContent>
    </Card>
  )

  return (
    <div className="max-w-4xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">แดชบอร์ด</h1>
          <p className="text-text-muted">ภาพรวมการทำงานของโปรไฟล์</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {stat('ลิงก์ทั้งหมด', totalLinks, LinkIcon, 'ลิงก์ที่สร้างทั้งหมด')}
        {stat('ลิงก์เปิดใช้งาน', activeLinks, LinkIcon, 'ลิงก์ที่แสดงต่อสาธารณะ')}
        {stat('ผู้เข้าชมทั้งหมด', totalViews, Eye, 'จำนวนครั้งที่เข้าชมหน้า')}
        {stat('คลิกลิงก์ทั้งหมด', totalClicks, TrendingUp, 'จำนวนครั้งที่คลิกลิงก์')}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">ลิงก์ที่ถูกคลิกมากที่สุด</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentLinks.length > 0 ? (
                recentLinks.map((l) => (
                  <div key={l.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{l.title}</Badge>
                    </div>
                    <span className="font-mono text-text-muted">{l.clickCount} ครั้ง</span>
                  </div>
                ))
              ) : (
                <p className="text-text-muted text-sm">ยังไม่มีข้อมูล</p>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">กิจกรรมล่าสุด</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentViews.length > 0 ? (
                recentViews.map((v) => (
                  <div key={v.id} className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">{v.path}</span>
                    <span className="text-xs text-text-muted">{new Date(v.createdAt).toLocaleDateString('th-TH')}</span>
                  </div>
                ))
              ) : (
                <p className="text-text-muted text-sm">ยังไม่มีกิจกรรม</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
