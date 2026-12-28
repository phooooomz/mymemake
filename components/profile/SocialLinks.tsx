'use client'

import * as React from 'react'
import { LinkCard } from './LinkCard'

export interface SocialLink {
  id: string
  title: string
  description?: string | null
  url: string
  icon: string
  isFeatured: boolean
}

export function SocialLinks({ links }: { links: SocialLink[] }) {
  const featured = links.filter((l) => l.isFeatured)
  const rest = links.filter((l) => !l.isFeatured)

  return (
    <div className="flex flex-col gap-3">
      {featured.length > 0 && (
        <div className="space-y-3">
          {featured.map((link) => (
            <LinkCard key={link.id} {...link} />
          ))}
        </div>
      )}
      {rest.length > 0 && (
        <div className="space-y-3">
          {rest.map((link) => (
            <LinkCard key={link.id} {...link} />
          ))}
        </div>
      )}
    </div>
  )
}
