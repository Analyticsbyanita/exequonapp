'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import ChatAssistant from '@/components/ChatAssistant'
import { motion } from 'framer-motion'

export default function BillingPage() {
  const [trialStatus, setTrialStatus] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/user/trial-status')
      .then(res => res.json())
      .then(data => {
        setTrialStatus(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleSubscribe = () => {
    window.location.href = '/api/billing/checkout'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Sidebar />
      <div className="ml-[260px]">
        <TopNav />
        <main className="p-6">
          <div className="space-y-6 max-w-6xl">
            <h1 className="text-3xl font-bold text-white">Billing & Subscription</h1>

            {loading ? (
              <div className="text-center py-12 text-slate-400">Loading...</div>
            ) : (
              <>
                {/* Trial Status */}
                {trialStatus?.isTrialActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border-2 border-blue-500/50"
                  >
                    <h2 className="text-2xl font-semibold mb-4 text-blue-400">
                      Free Trial Active
                    </h2>
                    {trialStatus.trialEndDate && (
                      <p className="text-slate-400 mb-4">
                        Your trial ends on {new Date(trialStatus.trialEndDate).toLocaleDateString()}
                      </p>
                    )}
                    <button
                      onClick={handleSubscribe}
                      className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity"
                    >
                      Subscribe Now
                    </button>
                  </motion.div>
                )}

                {/* Subscription Plans */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      name: 'Solo',
                      price: '$29',
                      period: '/month',
                      features: ['Unlimited tasks', 'Email integration', 'Basic AI insights', '1 user'],
                    },
                    {
                      name: 'SMB',
                      price: '$99',
                      period: '/month',
                      features: [
                        'Everything in Solo',
                        'Ecommerce integrations',
                        'Advanced AI insights',
                        'Up to 5 users',
                        'Custom KPIs',
                      ],
                      popular: true,
                    },
                    {
                      name: 'Enterprise',
                      price: 'Custom',
                      period: '',
                      features: [
                        'Everything in SMB',
                        'Unlimited users',
                        'Department management',
                        'Advanced analytics',
                        'Dedicated support',
                        'Custom integrations',
                      ],
                    },
                  ].map((plan, idx) => (
                    <motion.div
                      key={plan.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className={`bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border ${
                        plan.popular ? 'border-2 border-blue-500/50 shadow-lg shadow-blue-500/20' : 'border-slate-700/50'
                      }`}
                    >
                      {plan.popular && (
                        <div className="text-center mb-4">
                          <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">
                            Most Popular
                          </span>
                        </div>
                      )}
                      <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                      <div className="mb-4">
                        <span className="text-3xl font-bold text-blue-400">{plan.price}</span>
                        <span className="text-slate-400">{plan.period}</span>
                      </div>
                      <ul className="space-y-2 mb-6">
                        {plan.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2 text-sm">
                            <span className="text-green-400">✓</span>
                            <span className="text-slate-400">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        onClick={handleSubscribe}
                        className={`w-full py-3 rounded-lg font-semibold ${
                          plan.popular
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90'
                            : 'bg-slate-700/50 text-white hover:bg-slate-700'
                        } transition-opacity`}
                      >
                        {plan.price === 'Custom' ? 'Contact Sales' : 'Subscribe'}
                      </button>
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </div>
        </main>
      </div>
      <ChatAssistant />
    </div>
  )
}
