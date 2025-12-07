'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import LoadingScreen from '@/components/LoadingScreen'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)

  useEffect(() => {
    // Check authentication
    fetch('/api/user/me')
      .then(res => {
        if (res.ok) {
          setAuthorized(true)
        } else {
          router.push('/auth/login')
        }
      })
      .catch(() => router.push('/auth/login'))
      .finally(() => setLoading(false))
  }, [router])

  if (loading) {
    return <LoadingScreen />
  }

  if (!authorized) {
    return null
  }

  return <>{children}</>
}







