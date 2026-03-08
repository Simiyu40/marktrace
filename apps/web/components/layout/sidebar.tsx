'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Home,
  FileText,
  Calendar,
  Users,
  AlertTriangle,
  User,
  Settings,
  LogOut,
  Shield,
  TrendingUp,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const studentNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/assignments', label: 'Assignments', icon: FileText },
  { href: '/exams', label: 'Exams', icon: Calendar },
  { href: '/class-rep', label: 'Class Rep', icon: Users },
  { href: '/disputes', label: 'Disputes', icon: AlertTriangle },
]

const adminNavItems = [
  { href: '/admin', label: 'Dashboard', icon: Home },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/reports', label: 'Reports', icon: AlertTriangle },
  { href: '/admin/analytics', label: 'Analytics', icon: TrendingUp },
]

interface SidebarProps {
  role: 'student' | 'class_rep' | 'admin'
  userName?: string
  userEmail?: string
}

export function Sidebar({ role, userName, userEmail }: SidebarProps) {
  const pathname = usePathname()
  const navItems = role === 'admin' ? adminNavItems : studentNavItems

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <div className="flex h-full w-64 flex-col bg-navy text-white">
      <div className="flex h-16 items-center border-b border-navy-600 px-6">
        <Link href="/" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-gold flex items-center justify-center">
            <span className="text-navy font-bold text-lg">M</span>
          </div>
          <span className="text-xl font-bold text-gold">MarkTrace</span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-navy-600 text-white'
                  : 'text-navy-200 hover:bg-navy-600 hover:text-white'
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-navy-600 p-4">
        <div className="flex items-center space-x-3 rounded-lg px-3 py-2">
          <div className="h-10 w-10 rounded-full bg-navy-600 flex items-center justify-center">
            <User className="h-5 w-5 text-gold" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{userName || 'Student'}</p>
            <p className="text-xs text-navy-300 truncate">{userEmail}</p>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <Link
            href="/settings"
            className="flex items-center space-x-2 text-navy-300 hover:text-white transition-colors"
          >
            <Settings className="h-4 w-4" />
            <span className="text-sm">Settings</span>
          </Link>
          <button
            onClick={handleSignOut}
            className="flex items-center space-x-2 text-navy-300 hover:text-white transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  )
}
