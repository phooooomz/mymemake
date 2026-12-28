'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  asChild?: boolean
}

const variants = {
  variant: {
    default: 'bg-accent text-bg hover:bg-accent/90',
    destructive: 'bg-red-500 text-white hover:bg-red-600',
    outline: 'border border-border bg-surface hover:bg-card',
    secondary: 'bg-surface text-text-primary hover:bg-card',
    ghost: 'hover:bg-surface',
    link: 'text-text-secondary underline-offset-4 hover:underline hover:text-text-primary',
  },
  size: {
    default: 'h-10 px-4 py-2',
    sm: 'h-9 px-3',
    lg: 'h-11 px-8',
    icon: 'h-10 w-10',
  },
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : 'button'
    return (
      <Comp
        {...(asChild ? {} : { type: 'button' })}
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-card text-sm font-medium transition-colors active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none',
          variants.variant[variant],
          variants.size[size],
          className,
        )}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button }
