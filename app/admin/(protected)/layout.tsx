import LinkNext from 'next/link'
import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { LogoutButton } from '@/components/admin/LogoutButton'
import {
  LayoutDashboard,
  User,
  Link as LinkIcon,
  FolderGit2,
  Settings,
} from 'lucide-react'

const nav = [
  { name: 'แดชบอร์ด', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'โปรไฟล์', href: '/admin/profile', icon: User },
  { name: 'ลิงก์', href: '/admin/links', icon: LinkIcon },
  { name: 'โปรเจกต์', href: '/admin/projects', icon: FolderGit2 },
  { name: 'ตั้งค่า', href: '/admin/settings', icon: Settings },
]

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()
  if (!session) redirect('/admin/login')

  return (
    <div className="min-h-screen bg-bg">
      <aside className="fixed top-0 left-0 z-40 h-screen w-20 md:w-60 border-r border-border bg-surface">
        <div className="p-4">
          <LinkNext href="/" className="font-bold text-lg">memake</LinkNext>
        </div>
        <nav className="mt-2 flex flex-col gap-1 p-2">
          {nav.map((item) => (
            <LinkNext
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-card hover:text-accent"
            >
              <item.icon className="h-4 w-4 shrink-0" />
              <span className="hidden md:inline">{item.name}</span>
            </LinkNext>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-2">
          <LogoutButton />
        </div>
      </aside>
      <div className="md:ml-60 ml-20 p-6 lg:p-8">{children}</div>
    </div>
  )
}
