'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import ChatAssistant from '@/components/ChatAssistant'
import { motion } from 'framer-motion'

interface KPI {
  id: string
  name: string
  description: string | null
  target: number
  current: number
  unit: string | null
  period: string
}

export default function MetricsPage() {
  const [kpis, setKpis] = useState<KPI[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/kpis')
      .then(res => res.json())
      .then(data => {
        setKpis(data.kpis || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Sidebar />
      <div className="ml-[260px]">
        <TopNav />
        <main className="p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-white">Metrics & KPIs</h1>
              <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                + Create KPI
              </button>
            </div>

            {loading ? (
              <div className="text-center py-12 text-slate-400">Loading metrics...</div>
            ) : kpis.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-400 mb-4">No KPIs defined yet.</p>
                <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                  Create Your First KPI
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {kpis.map((kpi, idx) => {
                  const progress = calculateProgress(kpi.current, kpi.target)
                  return (
                    <motion.div
                      key={kpi.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border border-slate-700/50 hover:border-slate-600/50 transition-all"
                    >
                      <h3 className="text-xl font-semibold mb-2 text-white">{kpi.name}</h3>
                      {kpi.description && (
                        <p className="text-sm text-slate-400 mb-4">{kpi.description}</p>
                      )}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-2xl font-bold text-blue-400">
                            {kpi.current} {kpi.unit || ''}
                          </span>
                          <span className="text-slate-400">
                            / {kpi.target} {kpi.unit || ''}
                          </span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1, delay: idx * 0.1 }}
                            className={`h-full ${
                              progress >= 100
                                ? 'bg-green-500'
                                : progress >= 75
                                ? 'bg-blue-500'
                                : progress >= 50
                                ? 'bg-yellow-500'
                                : 'bg-red-500'
                            }`}
                          />
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">Period: {kpi.period}</p>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </div>
        </main>
      </div>
      <ChatAssistant />
    </div>
  )
}
