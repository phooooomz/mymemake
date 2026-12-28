'use client'

import * as React from 'react'
import { Avatar } from '@/components/ui/avatar'
import { MapPin } from 'lucide-react'

export interface ProfileCardProps {
  name: string
  username?: string | null
  bio?: string | null
  location?: string | null
  avatarUrl?: string | null
  onlineStatus?: boolean
}

export function ProfileCard({
  name,
  username,
  bio,
  location,
  avatarUrl,
  onlineStatus = false,
}: ProfileCardProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <Avatar size="xl" src={avatarUrl ?? undefined} alt={`รูปโปรไฟล์ของ ${name}`} />
        {onlineStatus && (
          <span
            className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-bg bg-green-500"
            role="img"
            aria-label="สถานะออนไลน์"
          />
        )}
      </div>
      <h1 className="text-2xl font-bold tracking-tight">{name}</h1>
      {username && <p className="text-sm text-text-muted">@{username}</p>}
      {bio && (
        <p className="max-w-md text-center text-sm leading-relaxed text-text-secondary">
          {bio}
        </p>
      )}
      {location && (
        <p className="flex items-center gap-1.5 text-xs text-text-muted">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {location}
        </p>
      )}
    </div>
  )
}
