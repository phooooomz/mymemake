'use client'

import * as React from 'react'
import { linkSchema, type LinkInput } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Plus, Trash2, Pencil, X, GripVertical, Eye, EyeOff, Star,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface LinkItem {
  id: string
  title: string
  description: string | null
  url: string
  icon: string
  isEnabled: boolean
  isFeatured: boolean
  sortOrder: number
}

const ICON_OPTIONS = [
  'GITHUB', 'INSTAGRAM', 'FACEBOOK', 'TIKTOK', 'YOUTUBE', 'X',
  'DISCORD', 'TELEGRAM', 'LINE', 'WEBSITE', 'EMAIL', 'CUSTOM',
] as const

type ListState = { kind: 'success' | 'error'; text: string } | null

export function LinkList({ initialLinks }: { initialLinks: LinkItem[] }) {
  const [links, setLinks] = React.useState<LinkItem[]>(initialLinks)
  const [editing, setEditing] = React.useState<string | null>(null)
  const [creating, setCreating] = React.useState(false)
  const [message, setMessage] = React.useState<ListState>(null)
  const [dragging, setDragging] = React.useState<string | null>(null)

  const sorted = React.useMemo(
    () => [...links].sort((a, b) => a.sortOrder - b.sortOrder),
    [links],
  )

  const flash = (kind: 'success' | 'error', text: string) => {
    setMessage({ kind, text })
    setTimeout(() => setMessage(null), 3000)
  }

  const refresh = async () => {
    const res = await fetch('/api/links')
    const json = await res.json()
    setLinks(json.links ?? [])
  }

  const createLink = async (data: LinkInput) => {
    const res = await fetch('/api/links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(typeof err.error === 'string' ? err.error : 'สร้างลิงก์ไม่สำเร็จ')
    }
    setCreating(false)
    await refresh()
    flash('success', 'สร้างลิงก์แล้ว')
  }

  const updateLink = async (id: string, data: Partial<LinkInput>) => {
    const res = await fetch(`/api/links/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(typeof err.error === 'string' ? err.error : 'อัปเดตไม่สำเร็จ')
    }
    setEditing(null)
    await refresh()
    flash('success', 'อัปเดตแล้ว')
  }

  const deleteLink = async (id: string) => {
    if (!confirm('ลบลิงก์นี้ใช่หรือไม่')) return
    const res = await fetch(`/api/links/${id}`, { method: 'DELETE' })
    if (!res.ok) return flash('error', 'ลบไม่สำเร็จ')
    setLinks((prev) => prev.filter((l) => l.id !== id))
    flash('success', 'ลบแล้ว')
  }

  const toggle = async (id: string, field: 'isEnabled' | 'isFeatured') => {
    const current = links.find((l) => l.id === id)
    if (!current) return
    const res = await fetch(`/api/links/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [field]: !current[field] }),
    })
    if (!res.ok) return flash('error', 'อัปเดตไม่สำเร็จ')
    setLinks((prev) =>
      prev.map((l) => (l.id === id ? { ...l, [field]: !l[field] } : l)),
    )
  }

  const handleDrop = async (draggedId: string, targetId: string) => {
    setDragging(null)
    if (draggedId === targetId) return
    const list = [...sorted]
    const from = list.findIndex((l) => l.id === draggedId)
    const to = list.findIndex((l) => l.id === targetId)
    if (from === -1 || to === -1) return
    const [moved] = list.splice(from, 1)
    list.splice(to, 0, moved)
    const updates = list.map((l, i) => ({ id: l.id, sortOrder: i }))
    setLinks(list.map((l, i) => ({ ...l, sortOrder: i })))
    const res = await fetch('/api/links/reorder', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    })
    if (!res.ok) {
      await refresh()
      flash('error', 'เรียงลำดับไม่สำเร็จ')
    } else {
      flash('success', 'เรียงลำดับแล้ว')
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <CardTitle className="text-lg font-bold">จัดการลิงก์</CardTitle>
          <Badge variant="secondary">{sorted.length}</Badge>
        </div>
        {!creating && !editing && (
          <Button onClick={() => setCreating(true)} variant="outline" size="sm">
            <Plus className="mr-1 h-4 w-4" /> เพิ่มลิงก์
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {message && (
          <div
            className={`mb-3 rounded-lg border p-2 text-sm ${
              message.kind === 'success'
                ? 'border-accent/30 bg-accent/10 text-accent'
                : 'border-red-500/30 bg-red-500/10 text-red-400'
            }`}
            role="status"
          >
            {message.text}
          </div>
        )}

        {creating && (
          <LinkForm
            onCancel={() => setCreating(false)}
            onSave={createLink}
          />
        )}
        {editing && (
          <LinkForm
            link={sorted.find((l) => l.id === editing)!}
            onCancel={() => setEditing(null)}
            onSave={(data) => updateLink(editing, data)}
          />
        )}

        <div className="mt-4 space-y-2">
          {sorted.length === 0 ? (
            <p className="py-8 text-center text-sm text-text-muted">
              ยังไม่มีลิงก์ กดเพิ่มลิงก์เพื่อสร้างลิงก์แรก
            </p>
          ) : (
            sorted.map((link, index) => (
              <div
                key={link.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', link.id)
                  e.dataTransfer.effectAllowed = 'move'
                  setDragging(link.id)
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const draggedId = e.dataTransfer.getData('text/plain')
                  handleDrop(draggedId, link.id)
                }}
                onDragEnd={() => setDragging(null)}
                className={cn(
                  'flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:bg-surface',
                  dragging === link.id && 'opacity-50',
                )}
              >
                <span className="flex flex-col items-center" aria-hidden="true">
                  <GripVertical className="h-4 w-4 cursor-grab text-text-muted active:cursor-grabbing" />
                  <span className="text-[10px] text-text-muted">{index + 1}</span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium">{link.title}</span>
                    {!link.isEnabled && <Badge variant="default">ปิด</Badge>}
                    {link.isFeatured && <Badge variant="success">แนะนำ</Badge>}
                  </div>
                  {link.description && (
                    <p className="truncate text-xs text-text-muted">{link.description}</p>
                  )}
                  <p className="truncate text-[10px] text-text-muted">
                    {link.icon} · {link.url}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => toggle(link.id, 'isEnabled')}
                    className="rounded p-1.5 text-text-muted transition-colors hover:text-accent"
                    title={link.isEnabled ? 'ซ่อนจากหน้าสาธารณะ' : 'แสดงบนหน้าสาธารณะ'}
                    aria-label={link.isEnabled ? 'ซ่อนลิงก์' : 'แสดงลิงก์'}
                  >
                    {link.isEnabled ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={() => toggle(link.id, 'isFeatured')}
                    className={cn(
                      'rounded p-1.5 transition-colors hover:text-accent',
                      link.isFeatured ? 'text-accent' : 'text-text-muted',
                    )}
                    title="ตั้งเป็นลิงก์แนะนำ"
                    aria-pressed={link.isFeatured}
                    aria-label="ลิงก์แนะนำ"
                  >
                    <Star className={cn('h-4 w-4', link.isFeatured && 'fill-current')} />
                  </button>
                  <button
                    onClick={() => { setCreating(false); setEditing(link.id) }}
                    className="rounded p-1.5 text-text-secondary transition-colors hover:text-accent"
                    title="แก้ไข"
                    aria-label={`แก้ไขลิงก์ ${link.title}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteLink(link.id)}
                    className="rounded p-1.5 text-text-muted transition-colors hover:text-red-400"
                    title="ลบ"
                    aria-label={`ลบลิงก์ ${link.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function LinkForm({
  link,
  onSave,
  onCancel,
}: {
  link?: LinkItem
  onSave: (data: LinkInput) => Promise<void>
  onCancel: () => void
}) {
  const [error, setError] = React.useState<string | null>(null)
  const [submitting, setSubmitting] = React.useState(false)
  const [form, setForm] = React.useState({
    title: link?.title ?? '',
    description: link?.description ?? '',
    url: link?.url ?? '',
    icon: link?.icon ?? 'CUSTOM',
    isFeatured: link?.isFeatured ?? false,
  })

  const set = (key: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!form.title.trim()) return setError('กรุณากรอกชื่อลิงก์')
    if (!form.url.trim()) return setError('กรุณากรอก URL')
    setSubmitting(true)
    try {
      await onSave({
        title: form.title.trim(),
        description: form.description || undefined,
        url: form.url.trim(),
        icon: form.icon as LinkInput['icon'],
        isFeatured: form.isFeatured,
        isEnabled: link?.isEnabled ?? true,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาด')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={submit}
      className="mb-4 space-y-3 rounded-lg border border-accent/40 bg-accent/5 p-3"
    >
      {error && (
        <p className="rounded border border-red-500/30 bg-red-500/10 p-2 text-xs text-red-400">
          {error}
        </p>
      )}
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="link-title">ชื่อ</Label>
          <Input
            id="link-title"
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="เช่น GitHub ของฉัน"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="link-url">URL</Label>
          <Input
            id="link-url"
            value={form.url}
            onChange={(e) => set('url', e.target.value)}
            placeholder="https://github.com/username"
          />
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="link-desc">คำอธิบาย (ไม่บังคับ)</Label>
          <Input
            id="link-desc"
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            placeholder="คำอธิบายสั้น ๆ"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="link-icon">ไอคอน</Label>
          <select
            id="link-icon"
            value={form.icon}
            onChange={(e) => set('icon', e.target.value)}
            className="flex h-10 w-full rounded-md border border-border bg-surface px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {ICON_OPTIONS.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox
          checked={form.isFeatured}
          onChange={(e) => set('isFeatured', e.target.checked)}
        />
        ตั้งเป็นลิงก์แนะนำ
      </label>
      <div className="flex gap-2">
        <Button type="submit" disabled={submitting} className="flex-1">
          {submitting ? 'กำลังบันทึก...' : 'บันทึก'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          <X className="mr-1 h-4 w-4" /> ยกเลิก
        </Button>
      </div>
    </form>
  )
}
