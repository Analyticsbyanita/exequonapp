'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import ChatAssistant from '@/components/ChatAssistant'
import { motion } from 'framer-motion'

interface Integration {
  id: string
  type: string
  name: string
  isActive: boolean
  lastSync: string | null
}

const availableIntegrations = [
  { type: 'EMAIL', name: 'Email (Gmail, Outlook)', icon: '📧', description: 'Connect your email inbox' },
  { type: 'CALENDAR', name: 'Calendar (Google, Outlook)', icon: '📅', description: 'Sync your calendar' },
  { type: 'SHOPIFY', name: 'Shopify Store', icon: '🛍️', description: 'Connect your Shopify store' },
  { type: 'ETSY', name: 'Etsy Store', icon: '🎨', description: 'Connect your Etsy shop' },
  { type: 'CRM', name: 'CRM (HubSpot, Klaviyo, Zoho)', icon: '📊', description: 'Connect your CRM' },
  { type: 'SOCIAL_MEDIA', name: 'Social Media', icon: '📱', description: 'Connect social media accounts' },
]

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/integrations')
      .then(res => res.json())
      .then(data => {
        setIntegrations(data.integrations || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleConnect = async (type: string) => {
    window.location.href = `/api/integrations/${type}/connect`
  }

  const isConnected = (type: string) => {
    return integrations.some(i => i.type === type && i.isActive)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Sidebar />
      <div className="ml-[260px]">
        <TopNav />
        <main className="p-6">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Integrations</h1>
              <p className="text-slate-400">
                Connect your tools and platforms to automate task creation and insights
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableIntegrations.map((integration, idx) => {
                const connected = isConnected(integration.type)
                return (
                  <motion.div
                    key={integration.type}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border border-slate-700/50 hover:border-slate-600/50 transition-all"
                  >
                    <div className="text-4xl mb-4">{integration.icon}</div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{integration.name}</h3>
                    <p className="text-sm text-slate-400 mb-4">{integration.description}</p>
                    {connected ? (
                      <div className="flex items-center gap-2">
                        <span className="text-green-400 text-sm">✓ Connected</span>
                        <button className="ml-auto px-4 py-2 bg-slate-700/50 text-white rounded-lg text-sm hover:bg-slate-700 transition-colors">
                          Manage
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleConnect(integration.type)}
                        className="w-full py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity text-sm"
                      >
                        Connect
                      </button>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </main>
      </div>
      <ChatAssistant />
    </div>
  )
}
