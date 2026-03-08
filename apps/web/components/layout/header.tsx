'use client'

import { Bell, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface HeaderProps {
  userName?: string
  userAvatar?: string
  notificationCount?: number
}

export function Header({ userName, userAvatar, notificationCount = 0 }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <Link href="/notifications" className="relative">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-maroon text-xs text-white">
                  {notificationCount > 9 ? '9+' : notificationCount}
                </span>
              )}
            </Button>
          </Link>

          <div className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={userAvatar} alt={userName} />
              <AvatarFallback className="bg-navy text-white text-sm">
                {userName?.charAt(0).toUpperCase() || 'S'}
              </AvatarFallback>
            </Avatar>
            <span className="hidden text-sm font-medium text-navy sm:block">
              {userName || 'Student'}
            </span>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t lg:hidden">
          <nav className="space-y-1 px-4 py-3">
            <Link
              href="/dashboard"
              className="block rounded-lg px-3 py-2 text-base font-medium text-navy hover:bg-cream"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              href="/assignments"
              className="block rounded-lg px-3 py-2 text-base font-medium text-navy hover:bg-cream"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Assignments
            </Link>
            <Link
              href="/exams"
              className="block rounded-lg px-3 py-2 text-base font-medium text-navy hover:bg-cream"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Exams
            </Link>
            <Link
              href="/class-rep"
              className="block rounded-lg px-3 py-2 text-base font-medium text-navy hover:bg-cream"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Class Rep
            </Link>
            <Link
              href="/disputes"
              className="block rounded-lg px-3 py-2 text-base font-medium text-navy hover:bg-cream"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Disputes
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
