'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import StatsCard from '@/components/dashboard/StatsCard'
import LineChartCard from '@/components/dashboard/LineChartCard'
import PieChartCard from '@/components/dashboard/PieChartCard'
import BarChartCard from '@/components/dashboard/BarChartCard'
import UpcomingProjects from '@/components/dashboard/UpcomingProjects'
import QuickActions from '@/components/dashboard/QuickActions'
import ChatAssistant from '@/components/ChatAssistant'

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/dashboard/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data)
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
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatsCard
              title="Total Projects"
              value={stats?.projects?.total || 12}
              icon="📁"
              trend={{ value: 12, isPositive: true }}
              delay={0}
            />
            <StatsCard
              title="Finished Tasks"
              value={stats?.tasks?.completed || 45}
              icon="✓"
              trend={{ value: 8, isPositive: true }}
              delay={0.1}
            />
            <StatsCard
              title="Unfinished Tasks"
              value={stats?.tasks?.pending || 23}
              icon="⏳"
              trend={{ value: 5, isPositive: false }}
              delay={0.2}
            />
            <StatsCard
              title="Unread Messages"
              value={stats?.communications?.unread || 7}
              icon="📧"
              trend={{ value: 3, isPositive: false }}
              delay={0.3}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <LineChartCard />
            </div>
            <div>
              <PieChartCard />
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div>
              <BarChartCard />
            </div>
            <div>
              <UpcomingProjects />
            </div>
            <div>
              <QuickActions />
            </div>
          </div>
        </main>
      </div>

      <ChatAssistant />
    </div>
  )
}
