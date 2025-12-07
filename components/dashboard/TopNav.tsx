'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function TopNav() {
  const [user, setUser] = useState<any>(null)
  const [showDropdown, setShowDropdown] = useState(false)

  useEffect(() => {
    fetch('/api/user/me')
      .then(res => res.json())
      .then(data => setUser(data.user))
  }, [])

  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left: Logo + Title */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold">E</span>
          </div>
          <h1 className="text-xl font-semibold text-white">Dashboard</h1>
        </div>

        {/* Center: Workspace/Company */}
        <div className="flex-1 flex justify-center">
          <div className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50">
            <span className="text-sm text-slate-300">
              {user?.organization?.name || 'Personal Workspace'}
            </span>
          </div>
        </div>

        {/* Right: Search + Notifications + Profile */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-64 px-4 py-2 pl-10 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">🔍</span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-slate-800/50 text-slate-400 hover:text-white transition-colors">
            <span className="text-xl">🔔</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
              {user?.name && (
                <span className="text-sm text-slate-300 hidden md:block">{user.name}</span>
              )}
              <span className="text-slate-500">▼</span>
            </button>

            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700/50 rounded-lg shadow-xl overflow-hidden"
              >
                <div className="p-4 border-b border-slate-700/50">
                  <p className="text-sm font-medium text-white">{user?.name || 'User'}</p>
                  <p className="text-xs text-slate-400">{user?.email || ''}</p>
                </div>
                <div className="p-2">
                  <a href="/dashboard/settings" className="block px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/50 rounded">
                    Settings
                  </a>
                  <a href="/dashboard/profile" className="block px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/50 rounded">
                    Profile
                  </a>
                  <button className="block w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-slate-700/50 rounded">
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}



