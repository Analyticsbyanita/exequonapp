'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface QuickAction {
  name: string
  description: string
  icon: string
  href: string
  color: string
}

const actions: QuickAction[] = [
  {
    name: 'New Task',
    description: 'Create a new task',
    icon: '✓',
    href: '/dashboard/work-hub',
    color: 'from-blue-500/20 to-blue-600/20',
  },
  {
    name: 'New Project',
    description: 'Start a new project',
    icon: '📁',
    href: '/dashboard/projects',
    color: 'from-purple-500/20 to-purple-600/20',
  },
  {
    name: 'Schedule Meeting',
    description: 'Book a meeting',
    icon: '📅',
    href: '/dashboard/calendar',
    color: 'from-green-500/20 to-green-600/20',
  },
  {
    name: 'Create Presentation',
    description: 'Generate presentation',
    icon: '🎨',
    href: '/dashboard/presentations/new',
    color: 'from-pink-500/20 to-pink-600/20',
  },
  {
    name: 'Add Integration',
    description: 'Connect services',
    icon: '🔗',
    href: '/dashboard/integrations',
    color: 'from-orange-500/20 to-orange-600/20',
  },
  {
    name: 'View Analytics',
    description: 'Check metrics',
    icon: '📈',
    href: '/dashboard/metrics',
    color: 'from-cyan-500/20 to-cyan-600/20',
  },
]

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border border-slate-700/50"
    >
      <h3 className="text-lg font-semibold text-white mb-6">Quick Actions</h3>
      <div className="space-y-3">
        {actions.map((action, index) => (
          <Link
            key={action.name}
            href={action.href}
            className="block"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              className={`p-4 bg-gradient-to-r ${action.color} rounded-lg border border-slate-700/30 hover:border-slate-600/50 transition-all hover:scale-[1.02]`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center text-xl`}>
                  {action.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-white mb-0.5">{action.name}</h4>
                  <p className="text-xs text-slate-400">{action.description}</p>
                </div>
                <span className="text-slate-500">→</span>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </motion.div>
  )
}



