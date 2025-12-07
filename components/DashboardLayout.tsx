'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import ChatAssistant from './ChatAssistant'

interface DashboardLayoutProps {
  children: React.ReactNode
  userRole: string
  userType: string
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: '📊' },
  { name: 'Work Hub', href: '/dashboard/work-hub', icon: '⚡' },
  { name: 'Communications', href: '/dashboard/communications', icon: '📧' },
  { name: 'Integrations', href: '/dashboard/integrations', icon: '🔗' },
  { name: 'Metrics & KPIs', href: '/dashboard/metrics', icon: '📈' },
  { name: 'Presentations', href: '/dashboard/presentations', icon: '🎨' },
  { name: 'AI Assistant', href: '/dashboard/chat', icon: '🤖' },
  { name: 'Settings', href: '/dashboard/settings', icon: '⚙️' },
]

export default function DashboardLayout({ children, userRole, userType }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const pathname = usePathname()
  const [trialDaysLeft, setTrialDaysLeft] = useState<number | null>(null)

  useEffect(() => {
    // Fetch trial status
    fetch('/api/user/trial-status')
      .then(res => res.json())
      .then(data => {
        if (data.trialEndDate) {
          const end = new Date(data.trialEndDate)
          const now = new Date()
          const days = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
          setTrialDaysLeft(days > 0 ? days : 0)
        }
      })
  }, [])

  return (
    <div className="min-h-screen flex bg-exequon-black">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: sidebarOpen ? 0 : -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        className="fixed md:static inset-y-0 left-0 z-50 w-64 bg-exequon-charcoal border-r border-exequon-blue/20"
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-exequon-blue/20">
            <h1 className="text-2xl font-bold glow-text">EXEQUON</h1>
            <p className="text-xs text-exequon-silver mt-1">AI Executive Assistant</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-exequon-blue/20 border border-exequon-blue/50 sci-fi-glow'
                      : 'hover:bg-exequon-blue/10 border border-transparent'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Trial Banner */}
          {trialDaysLeft !== null && trialDaysLeft > 0 && (
            <div className="p-4 border-t border-exequon-blue/20">
              <div className="card p-3 rounded-lg">
                <p className="text-sm text-exequon-blue font-semibold">
                  {trialDaysLeft} days left in trial
                </p>
                <Link
                  href="/dashboard/billing"
                  className="text-xs text-exequon-silver hover:text-exequon-blue mt-1 block"
                >
                  Upgrade now →
                </Link>
              </div>
            </div>
          )}

          {/* User Profile */}
          <div className="p-4 border-t border-exequon-blue/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-exequon-blue/20 flex items-center justify-center">
                <span className="text-exequon-blue font-semibold">U</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">User</p>
                <p className="text-xs text-exequon-silver truncate">{userRole}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-exequon-charcoal/50 border-b border-exequon-blue/20 p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-exequon-blue"
            >
              ☰
            </button>
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard/billing"
                className="btn-secondary px-4 py-2 rounded-lg text-sm"
              >
                Billing
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>

      {/* Chat Assistant */}
      <ChatAssistant />
    </div>
  )
}





