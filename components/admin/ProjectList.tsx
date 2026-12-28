'use client'

import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { projectSchema, type ProjectInput } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ProjectItem {
  id: string
  name: string
  description?: string | null
  imageUrl?: string | null
  projectUrl?: string | null
  githubUrl?: string | null
  sortOrder: number
}

interface ProjectListProps {
  projects: ProjectItem[]
}

export function ProjectList({ projects }: ProjectListProps) {
  const [editing, setEditing] = React.useState<string | null>(null)
  const [message, setMessage] = React.useState<{ kind: 'success' | 'error'; text: string } | null>(null)

  const form = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    defaultValues: { name: '', description: '', imageUrl: '', projectUrl: '', githubUrl: '', sortOrder: 0 },
  })

  const sorted = [...projects].sort((a, b) => a.sortOrder - b.sortOrder)

  const createProject = async (data: ProjectInput) => {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('สร้างโปรเจกต์ไม่สำเร็จ')
    const json = await res.json()
    setMessage({ kind: 'success', text: 'สร้างโปรเจกต์แล้ว' })
    window.location.reload()
  }

  const updateProject = async (id: string, data: ProjectInput) => {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('อัปเดตไม่สำเร็จ')
    setEditing(null)
    setMessage({ kind: 'success', text: 'อัปเดตแล้ว' })
    window.location.reload()
  }

  const deleteProject = async (id: string) => {
    if (!confirm('ลบโปรเจกต์นี้ใช่หรือไม่')) return
    const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('ลบไม่สำเร็จ')
    setMessage({ kind: 'success', text: 'ลบแล้ว' })
    window.location.reload()
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-bold">จัดการโปรเจกต์</CardTitle>
        <Button
          onClick={() => { setEditing(null); form.reset() }}
          variant="outline" size="sm"
        >
          <Plus className="w-4 h-4 mr-1" /> เพิ่มโปรเจกต์
        </Button>
      </CardHeader>
      <CardContent>
        {message && (
          <div className={`mb-3 p-2 rounded text-sm ${
            message.kind === 'success' ? 'bg-accent/10 text-accent border border-accent/30' : 'bg-red-500/10 text-red-400 border border-red-500/30'
          }`}>{message.text}</div>
        )}
        {editing ? (
          <EditProjectForm project={sorted.find((p) => p.id === editing)!} form={form} onSave={updateProject} onCancel={() => setEditing(null)} />
        ) : (
          <CreateProjectForm form={form} onSave={createProject} />
        )}
        <div className="mt-4 space-y-2">
          {sorted.length === 0 ? (
            <p className="text-text-muted text-sm text-center py-4">ยังไม่มีโปรเจกต์</p>
          ) : (
            sorted.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-3 group hover:bg-surface">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-text-primary">{p.name}</h4>
                  {p.description && <p className="text-xs text-text-muted truncate">{p.description}</p>}
                  <div className="flex items-center gap-1 text-[10px] text-text-muted mt-1">
                    <>
                      {p.projectUrl && <span>{new URL(p.projectUrl).hostname}</span>}
                      {p.githubUrl && (
                        <>
                          <span className="mx-1">|</span>
                          <span>GitHub</span>
                        </>
                      )}
                    </>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setEditing(p.id)}
                    className="p-1.5 text-text-secondary hover:text-text-primary transition-colors"
                    title="แก้ไข"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteProject(p.id)}
                    className="p-1.5 text-text-muted hover:text-red-400 transition-colors"
                    title="ลบ"
                  >
                    <Trash2 className="w-4 h-4" />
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

function CreateProjectForm({ form, onSave }: { form: any; onSave: (data: ProjectInput) => Promise<void> }) {
  const [submitting, setSubmitting] = React.useState(false)
  const onSubmit = async (data: ProjectInput) => {
    setSubmitting(true)
    try { await onSave(data); form.reset() } catch (e: any) { alert(e.message) } finally { setSubmitting(false) }
  }
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 mb-4 p-3 rounded-lg border border-border bg-surface">
      <div className="space-y-2">
        <Label htmlFor="name">ชื่อโปรเจกต์</Label>
        <Input id="name" placeholder="เช่น เว็บพอร์ตโฟลิโอ" {...form.register('name')} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">รายละเอียด</Label>
        <Input id="description" placeholder="บอกเล่าเกี่ยวกับโปรเจกต์" {...form.register('description')} />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="imageUrl">รูปภาพ (URL)</Label>
          <Input id="imageUrl" placeholder="https://example.com/img.jpg" {...form.register('imageUrl')} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="projectUrl">เว็บไซต์โปรเจกต์ (URL)</Label>
          <Input id="projectUrl" placeholder="https://example.com" {...form.register('projectUrl')} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="githubUrl">GitHub (URL)</Label>
        <Input id="githubUrl" placeholder="https://github.com/user/repo" {...form.register('githubUrl')} />
      </div>
      <Button type="submit" disabled={submitting} className="w-full">{submitting ? '...' : 'สร้างโปรเจกต์'}</Button>
    </form>
  )
}

function EditProjectForm({ project, form, onSave, onCancel }: { project: ProjectItem; form: any; onSave: (id: string, data: ProjectInput) => Promise<void>; onCancel: () => void }) {
  const [submitting, setSubmitting] = React.useState(false)
  React.useEffect(() => { form.reset(project) }, [project, form])
  const onSubmit = async (data: ProjectInput) => {
    setSubmitting(true)
    try { await onSave(project.id, data) } catch (e: any) { alert(e.message) } finally { setSubmitting(false) }
  }
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 mb-4 p-3 rounded-lg border border-accent/50 bg-accent/5">
      <div className="space-y-2">
        <Label htmlFor="name">ชื่อโปรเจกต์</Label>
        <Input id="name" defaultValue={project.name} {...form.register('name')} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">รายละเอียด</Label>
        <Input id="description" defaultValue={project.description} {...form.register('description')} />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="imageUrl">รูปภาพ (URL)</Label>
          <Input id="imageUrl" defaultValue={project.imageUrl} {...form.register('imageUrl')} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="projectUrl">เว็บไซต์ (URL)</Label>
          <Input id="projectUrl" defaultValue={project.projectUrl} {...form.register('projectUrl')} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="githubUrl">GitHub (URL)</Label>
        <Input id="githubUrl" defaultValue={project.githubUrl} {...form.register('githubUrl')} />
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={submitting} className="flex-1">{submitting ? '...' : 'บันทึก'}</Button>
        <Button type="button" variant="outline" size="sm" onClick={onCancel} className="flex-1">
          <X className="w-4 h-4 mr-1" /> ยกเลิก
        </Button>
      </div>
    </form>
  )
}
