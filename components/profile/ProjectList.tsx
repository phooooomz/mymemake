'use client'

import * as React from 'react'
import { ExternalLink, Github } from 'lucide-react'

export interface PublicProject {
  id: string
  name: string
  description: string | null
  imageUrl: string | null
  projectUrl: string | null
  githubUrl: string | null
}

export function ProjectList({ projects }: { projects: PublicProject[] }) {
  if (projects.length === 0) {
    return (
      <p className="rounded-card border border-border bg-card p-8 text-center text-sm text-text-muted">
        ยังไม่มีโปรเจกต์ เพิ่มได้ในหน้าผู้ดูแลระบบ
      </p>
    )
  }
  return (
    <div className="grid gap-4">
      {projects.map((p) => (
        <div
          key={p.id}
          className="overflow-hidden rounded-card border border-border bg-card transition-colors hover:border-accent/40"
        >
          {p.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element -- รูปจาก URL ภายนอกที่ผู้ใช้ตั้งเอง
            <img
              src={p.imageUrl}
              alt={`ภาพประกอบโปรเจกต์ ${p.name}`}
              className="h-32 w-full object-cover"
              loading="lazy"
            />
          )}
          <div className="p-4">
            <h3 className="font-semibold text-text-primary">{p.name}</h3>
            {p.description && (
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                {p.description}
              </p>
            )}
            <div className="mt-3 flex items-center gap-4 text-xs">
              {p.projectUrl && (
                <a
                  href={p.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-text-secondary transition-colors hover:text-accent"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  เว็บไซต์
                </a>
              )}
              {p.githubUrl && (
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-text-secondary transition-colors hover:text-accent"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
