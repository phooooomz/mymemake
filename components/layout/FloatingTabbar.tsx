'use client'

import * as React from 'react'
import { Home, User, Briefcase, Share2, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'socials', label: 'Socials', icon: Share2 },
  { id: 'contact', label: 'Contact', icon: Mail },
]

export function FloatingTabbar() {
  const [active, setActive] = React.useState<string | null>(null)

  React.useEffect(() => {
    const sections = tabs
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      aria-label="นำทางระหว่างส่วนของหน้า"
      className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-50 -translate-x-1/2"
    >
      <div className="flex items-center gap-1 rounded-pill border border-border bg-surface/95 p-1.5 shadow-subtle backdrop-blur-md">
        {tabs.map((t) => (
          <a
            key={t.id}
            href={`/#${t.id}`}
            aria-label={t.label}
            aria-current={active === t.id ? 'true' : undefined}
            className={cn(
              'flex h-11 min-w-[48px] flex-col items-center justify-center gap-0.5 rounded-pill px-2 transition-colors active:scale-95',
              active === t.id
                ? 'bg-accent text-bg'
                : 'text-text-secondary hover:bg-card hover:text-text-primary',
            )}
          >
            <t.icon className="h-4 w-4" aria-hidden="true" />
            <span className="text-[9px] font-medium leading-none">{t.label}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}
