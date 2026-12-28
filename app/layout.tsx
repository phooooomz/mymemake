import type { Metadata } from 'next'
import { Kanit } from 'next/font/google'
import './globals.css'

const kanit = Kanit({
  subsets: ['latin', 'thai'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-kanit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'memake | Bio Link',
  description: 'Minimal dark bio link page.',
  openGraph: {
    title: 'memake | Bio Link',
    description: 'Minimal dark bio link page.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th" className="h-full dark" suppressHydrationWarning>
      <body className={`${kanit.variable} h-full font-kanit`}>{children}</body>
    </html>
  )
}
