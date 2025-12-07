'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import ChatAssistant from '@/components/ChatAssistant'
import { motion } from 'framer-motion'

interface Communication {
  id: string
  type: string
  subject: string | null
  summary: string | null
  source: string | null
  createdAt: string
}

export default function CommunicationsPage() {
  const [communications, setCommunications] = useState<Communication[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'email' | 'meeting' | 'document'>('all')

  useEffect(() => {
    fetch('/api/communications')
      .then(res => res.json())
      .then(data => {
        setCommunications(data.communications || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filteredComms = communications.filter(comm => {
    if (filter === 'all') return true
    return comm.type === filter.toUpperCase()
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'EMAIL': return '📧'
      case 'MEETING': return '🎥'
      case 'DOCUMENT': return '📄'
      default: return '📋'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Sidebar />
      <div className="ml-[260px]">
        <TopNav />
        <main className="p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-white">Conversations</h1>
              <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                + Process New
              </button>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 border-b border-slate-700/50">
              {(['all', 'email', 'meeting', 'document'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 font-medium transition-all ${
                    filter === f
                      ? 'border-b-2 border-blue-500 text-blue-400'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            {/* Communications List */}
            {loading ? (
              <div className="text-center py-12 text-slate-400">Loading communications...</div>
            ) : filteredComms.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                No communications found. Connect your email or calendar to get started!
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredComms.map((comm, idx) => (
                  <motion.div
                    key={comm.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border border-slate-700/50 hover:border-slate-600/50 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-3xl">{getTypeIcon(comm.type)}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold text-white">
                            {comm.subject || `${comm.type} Communication`}
                          </h3>
                          <span className="px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400">
                            {comm.type}
                          </span>
                        </div>
                        {comm.summary && (
                          <p className="text-slate-400 mb-2">{comm.summary}</p>
                        )}
                        {comm.source && (
                          <p className="text-sm text-slate-500">From: {comm.source}</p>
                        )}
                        <p className="text-xs text-slate-500 mt-2">
                          {new Date(comm.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-slate-700/50 text-white rounded-lg text-sm hover:bg-slate-700 transition-colors">
                        View Details
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
      <ChatAssistant />
    </div>
  )
}
