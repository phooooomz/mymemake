'use client'

import * as React from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import LinkNext from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Socials', href: '/socials' },
  { name: 'Contact', href: '/contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <LinkNext href="/" className="font-bold tracking-tight">
          memake
        </LinkNext>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="เมนูหลัก">
          {navLinks.map((link) => (
            <LinkNext
              key={link.name}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors',
                pathname === link.href
                  ? 'text-accent'
                  : 'text-text-secondary hover:text-text-primary',
              )}
            >
              {link.name}
            </LinkNext>
          ))}
        </nav>
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-text-secondary transition-colors hover:text-text-primary lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'ปิดเมนู' : 'เปิดเมนู'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav
          className="border-t border-border bg-bg px-4 pb-4 pt-2 lg:hidden"
          aria-label="เมนูมือถือ"
        >
          {navLinks.map((link) => (
            <LinkNext
              key={link.name}
              href={link.href}
              className={cn(
                'block rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                pathname === link.href
                  ? 'bg-surface text-accent'
                  : 'text-text-secondary hover:bg-surface hover:text-text-primary',
              )}
            >
              {link.name}
            </LinkNext>
          ))}
        </nav>
      )}
    </header>
  )
}
