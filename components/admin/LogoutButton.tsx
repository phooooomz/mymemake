'use client'

import { LogOut } from 'lucide-react'

export function LogoutButton() {
  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    window.location.assign('/admin/login')
  }
  return (
    <button
      onClick={logout}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text-muted transition-colors hover:bg-card hover:text-accent"
    >
      <LogOut className="h-4 w-4 shrink-0" />
      <span className="hidden md:inline">ออกจากระบบ</span>
    </button>
  )
}
