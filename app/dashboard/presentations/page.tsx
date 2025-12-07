'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import ChatAssistant from '@/components/ChatAssistant'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface Presentation {
  id: string
  title: string
  isVideo: boolean
  createdAt: string
}

export default function PresentationsPage() {
  const [presentations, setPresentations] = useState<Presentation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/presentations')
      .then(res => res.json())
      .then(data => {
        setPresentations(data.presentations || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Sidebar />
      <div className="ml-[260px]">
        <TopNav />
        <main className="p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-white">Presentations & Proposals</h1>
              <Link href="/dashboard/presentations/new" className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                + Create New
              </Link>
            </div>

            <p className="text-slate-400">
              Create AI-powered presentations and proposals with voiceovers
            </p>

            {loading ? (
              <div className="text-center py-12 text-slate-400">Loading presentations...</div>
            ) : presentations.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-400 mb-4">No presentations yet.</p>
                <Link href="/dashboard/presentations/new" className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity inline-block">
                  Create Your First Presentation
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {presentations.map((pres, idx) => (
                  <motion.div
                    key={pres.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border border-slate-700/50 hover:border-slate-600/50 transition-all hover:scale-105 cursor-pointer"
                  >
                    <div className="text-4xl mb-4">{pres.isVideo ? '🎥' : '📊'}</div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{pres.title}</h3>
                    <p className="text-xs text-slate-500">
                      Created {new Date(pres.createdAt).toLocaleDateString()}
                    </p>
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
