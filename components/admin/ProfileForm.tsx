'use client'

import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { profileSchema, type ProfileInput } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export interface ProfileFormProfile {
  id: string
  name: string
  username: string
  bio: string | null
  location: string | null
  onlineStatus: boolean
  siteTitle: string
  siteDescription: string | null
  seoTitle: string | null
  seoDescription: string | null
  ogImage: string | null
  favicon: string | null
  accentColor: string | null
  footerText: string | null
}

const EMPTY = ''

export function ProfileForm({ profile }: { profile: ProfileFormProfile }) {
  const [message, setMessage] = React.useState<{ kind: 'success' | 'error'; text: string } | null>(null)
  const [loading, setLoading] = React.useState(false)

  const form = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: profile.name,
      username: profile.username,
      bio: profile.bio ?? EMPTY,
      location: profile.location ?? EMPTY,
      onlineStatus: profile.onlineStatus,
      siteTitle: profile.siteTitle,
      siteDescription: profile.siteDescription ?? EMPTY,
      seoTitle: profile.seoTitle ?? EMPTY,
      seoDescription: profile.seoDescription ?? EMPTY,
      ogImage: profile.ogImage ?? EMPTY,
      favicon: profile.favicon ?? EMPTY,
      accentColor: profile.accentColor ?? '#FFFFFF',
      footerText: profile.footerText ?? EMPTY,
    },
  })

  const onSubmit = async (data: ProfileInput) => {
    setLoading(true)
    setMessage(null)
    try {
      const res = await fetch(`/api/profile/${profile.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(typeof err.error === 'string' ? err.error : 'บันทึกไม่สำเร็จ')
      }
      setMessage({ kind: 'success', text: 'บันทึกเรียบร้อยแล้ว' })
    } catch (e) {
      setMessage({ kind: 'error', text: e instanceof Error ? e.message : 'บันทึกไม่สำเร็จ' })
    } finally {
      setLoading(false)
    }
  }

  const err = (name: keyof ProfileInput) =>
    form.formState.errors[name]?.message as string | undefined

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-bold">จัดการโปรไฟล์</CardTitle>
      </CardHeader>
      <CardContent>
        {message && (
          <div
            className={`mb-4 rounded-lg border p-3 text-sm ${
              message.kind === 'success'
                ? 'border-accent/30 bg-accent/10 text-accent'
                : 'border-red-500/30 bg-red-500/10 text-red-400'
            }`}
            role="status"
          >
            {message.text}
          </div>
        )}
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">ชื่อแสดง</Label>
              <Input id="name" {...form.register('name')} className={cn(err('name') && 'border-red-500')} />
              {err('name') && <p className="text-xs text-red-400">{err('name')}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input id="username" {...form.register('username')} className={cn(err('username') && 'border-red-500')} />
              {err('username') && <p className="text-xs text-red-400">{err('username')}</p>}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio / คำอธิบาย</Label>
            <Input id="bio" placeholder="แนะนำตัวสั้น ๆ" {...form.register('bio')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">สถานที่ (ไม่บังคับ)</Label>
            <Input id="location" placeholder="กรุงเทพฯ, ประเทศไทย" {...form.register('location')} />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="onlineStatus" {...form.register('onlineStatus')} />
            <Label htmlFor="onlineStatus" className="cursor-pointer">
              แสดงสถานะออนไลน์
            </Label>
          </div>

          <div className="my-4 border-t border-border" />

          <h3 className="text-sm font-semibold text-text-secondary">SEO และรูปลักษณ์</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="siteTitle">ชื่อเว็บไซต์</Label>
              <Input id="siteTitle" {...form.register('siteTitle')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="siteDescription">คำอธิบายเว็บไซต์</Label>
              <Input id="siteDescription" {...form.register('siteDescription')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seoTitle">SEO Title</Label>
              <Input id="seoTitle" {...form.register('seoTitle')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seoDescription">SEO Description</Label>
              <Input id="seoDescription" {...form.register('seoDescription')} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="ogImage">รูปภาพ Open Graph (URL)</Label>
            <Input id="ogImage" placeholder="https://example.com/og.jpg" {...form.register('ogImage')} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="favicon">Favicon (URL)</Label>
              <Input id="favicon" placeholder="https://example.com/favicon.ico" {...form.register('favicon')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="accentColor">สี Accent</Label>
              <Input id="accentColor" placeholder="#FFFFFF" {...form.register('accentColor')} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="footerText">ข้อความท้ายหน้า</Label>
            <Input id="footerText" {...form.register('footerText')} />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'กำลังบันทึก...' : 'บันทึกการเปลี่ยนแปลง'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
