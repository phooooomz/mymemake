'use client'

import * as React from 'react'
import { ArrowRight } from 'lucide-react'
import {
  Github, Instagram, Facebook, Youtube, Twitter, Twitch,
  Send, Mail, Globe, Link as LinkIcon, MessageCircle, Music2,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const ICONS: Record<string, React.ElementType> = {
  GITHUB: Github,
  INSTAGRAM: Instagram,
  FACEBOOK: Facebook,
  TIKTOK: Music2,
  YOUTUBE: Youtube,
  X: Twitter,
  DISCORD: Twitch,
  TELEGRAM: Send,
  LINE: MessageCircle,
  WEBSITE: Globe,
  EMAIL: Mail,
  CUSTOM: LinkIcon,
}

export interface LinkCardProps {
  id: string
  title: string
  description?: string | null
  url: string
  icon: string
}

export function LinkCard({ id, title, description, url, icon }: LinkCardProps) {
  const Icon = ICONS[icon] ?? LinkIcon
  const isEmail = icon === 'EMAIL'
  const href = isEmail ? url : `/api/click/${id}`

  return (
    <a
      href={href}
      target={isEmail ? undefined : '_blank'}
      rel="noopener noreferrer"
      className={cn(
        'group flex items-center gap-3 rounded-card border border-border bg-card p-4 transition-colors',
        'hover:border-accent/40 hover:bg-surface active:scale-[0.98]',
      )}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-text-secondary transition-colors group-hover:text-accent">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-text-primary">
          {title}
        </span>
        {description && (
          <span className="block truncate text-xs text-text-muted">
            {description}
          </span>
        )}
      </span>
      <ArrowRight
        className="h-4 w-4 shrink-0 text-text-muted opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden="true"
      />
    </a>
  )
}
