'use client'

import * as React from 'react'
import LinkNext from 'next/link'

export function Footer({ text }: { text?: string }) {
  return (
    <footer className="border-t border-border bg-surface/80 backdrop-blur mt-auto pt-10 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs text-text-muted text-center">
          {text ?? 'Made with ❤️ using memake'} ·{' '}
          <LinkNext href="/admin/login" className="text-text-secondary hover:text-text-primary underline">
            Admin
          </LinkNext>
        </p>
      </div>
    </footer>
  )
}
