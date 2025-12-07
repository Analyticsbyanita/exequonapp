'use client'

import Sidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import ChatAssistant from '@/components/ChatAssistant'

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Sidebar />
      <div className="ml-[260px]">
        <TopNav />
        <main className="p-6">
          <div className="space-y-6 max-w-4xl">
            <h1 className="text-3xl font-bold text-white">Settings</h1>
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border border-slate-700/50">
              <h2 className="text-xl font-semibold mb-4 text-white">Profile Settings</h2>
              <p className="text-slate-400">Settings functionality coming soon...</p>
            </div>
          </div>
        </main>
      </div>
      <ChatAssistant />
    </div>
  )
}
