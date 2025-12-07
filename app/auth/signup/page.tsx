'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

type UserType = 'ENTERPRISE' | 'SMB' | 'SOLO'
type UserRole = 'CEO' | 'DEPARTMENT_HEAD' | 'EMPLOYEE' | 'SMB_OWNER' | 'SOLO_ENTREPRENEUR' | 'CREATOR'

export default function SignupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    userType: 'SOLO' as UserType,
    role: 'SOLO_ENTREPRENEUR' as UserRole,
    organizationName: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (res.ok) {
        router.push('/dashboard')
      } else {
        setError(data.error || 'Signup failed')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSSO = (provider: 'google' | 'microsoft') => {
    window.location.href = `/api/auth/${provider}`
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-12">
      <div className="absolute inset-0 network-pattern opacity-10" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="card p-8 rounded-lg">
          <h1 className="text-4xl font-bold mb-2 glow-text text-center">EXEQUON</h1>
          <p className="text-exequon-silver text-center mb-2">Start your 7-day free trial</p>
          <p className="text-exequon-blue text-sm text-center mb-8">No credit card required</p>

          {error && (
            <div className="mb-4 p-3 bg-red-900/20 border border-red-500/50 rounded text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">I am a...</label>
                  <select
                    value={formData.userType}
                    onChange={(e) => {
                      const userType = e.target.value as UserType
                      setFormData({
                        ...formData,
                        userType,
                        role: userType === 'ENTERPRISE' ? 'CEO' : 
                              userType === 'SMB' ? 'SMB_OWNER' : 'SOLO_ENTREPRENEUR',
                      })
                    }}
                    className="input w-full px-4 py-3 rounded-lg"
                  >
                    <option value="SOLO">Solo Entrepreneur / Creator</option>
                    <option value="SMB">Small Business Owner</option>
                    <option value="ENTERPRISE">Enterprise Employee / Executive</option>
                  </select>
                </div>

                {formData.userType === 'ENTERPRISE' && (
                  <div>
                    <label className="block text-sm font-medium mb-2">My Role</label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                      className="input w-full px-4 py-3 rounded-lg"
                    >
                      <option value="CEO">CEO / Executive</option>
                      <option value="DEPARTMENT_HEAD">Department Head</option>
                      <option value="EMPLOYEE">Employee</option>
                    </select>
                  </div>
                )}

                {formData.userType === 'ENTERPRISE' && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Organization Name</label>
                    <input
                      type="text"
                      value={formData.organizationName}
                      onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                      className="input w-full px-4 py-3 rounded-lg"
                      placeholder="Acme Corp"
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-primary w-full py-3 rounded-lg font-semibold"
                >
                  Continue
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="input w-full px-4 py-3 rounded-lg"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="input w-full px-4 py-3 rounded-lg"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Password</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    minLength={8}
                    className="input w-full px-4 py-3 rounded-lg"
                    placeholder="••••••••"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-secondary flex-1 py-3 rounded-lg font-semibold"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary flex-1 py-3 rounded-lg font-semibold disabled:opacity-50"
                  >
                    {loading ? 'Creating account...' : 'Start Free Trial'}
                  </button>
                </div>
              </>
            )}
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-exequon-blue/30"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-exequon-charcoal text-exequon-silver">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => handleSSO('google')}
                className="btn-secondary py-3 rounded-lg font-semibold"
              >
                Google
              </button>
              <button
                onClick={() => handleSSO('microsoft')}
                className="btn-secondary py-3 rounded-lg font-semibold"
              >
                Microsoft
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-exequon-silver text-sm">
            Already have an account?{' '}
            <Link href="/auth/login" className="link font-semibold">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}







