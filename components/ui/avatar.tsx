'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { User } from 'lucide-react'

export interface AvatarProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const sizeClass = {
  sm: 'h-8 w-8',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
  xl: 'h-24 w-24',
}

const iconSize = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
  xl: 'h-12 w-12',
}

const Avatar = React.forwardRef<HTMLImageElement, AvatarProps>(
  ({ className, size = 'md', src, alt = '', ...props }, ref) => {
    return (
      <div className={cn('relative shrink-0', sizeClass[size], className)}>
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- avatar ใช้ URL ภายนอกที่ผู้ใช้ตั้งเอง
          <img
            ref={ref}
            src={src}
            alt={alt}
            className="h-full w-full rounded-full object-cover"
            {...props}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-full bg-card text-text-muted">
            <User className={iconSize[size]} aria-hidden="true" />
          </div>
        )}
      </div>
    )
  },
)
Avatar.displayName = 'Avatar'

export { Avatar }
