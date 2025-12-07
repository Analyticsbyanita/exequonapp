'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])

  useEffect(() => {
    // Generate particles for the loading screen effect
    const particleArray = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }))
    setParticles(particleArray)
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background network pattern */}
      <div className="absolute inset-0 network-pattern opacity-20" />
      
      {/* Particle effect */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-exequon-blue rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              x: [0, Math.random() * 40 - 20],
              y: [0, Math.random() * 40 - 20],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4"
      >
        {/* Logo/Title */}
        <motion.h1
          className="text-7xl md:text-9xl font-bold mb-4 glow-text"
          animate={{ 
            textShadow: [
              '0 0 10px rgba(58, 166, 255, 0.8)',
              '0 0 20px rgba(58, 166, 255, 1)',
              '0 0 10px rgba(58, 166, 255, 0.8)',
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          EXEQUON
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-exequon-silver mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          AI Executive Assistant for Enterprise & Individual Productivity
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Link
            href="/auth/signup"
            className="btn-primary px-8 py-4 rounded-lg text-lg font-semibold"
          >
            Start Your 7-Day Free Trial
          </Link>
          <Link
            href="/auth/login"
            className="btn-secondary px-8 py-4 rounded-lg text-lg font-semibold"
          >
            Sign In
          </Link>
        </motion.div>

        {/* Features preview */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          {[
            { title: 'Communication Intelligence', desc: 'Transform emails, meetings, and documents into actionable tasks' },
            { title: 'AI-Powered Insights', desc: 'Get summaries, response drafts, and productivity metrics' },
            { title: 'Role-Based Dashboards', desc: 'Adaptive views for CEOs, teams, and solo entrepreneurs' },
          ].map((feature, idx) => (
            <div key={idx} className="card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-exequon-blue">{feature.title}</h3>
              <p className="text-exequon-silver">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Glowing connection lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3AA6FF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#49B0FF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 10 }).map((_, i) => (
          <line
            key={i}
            x1={Math.random() * 100 + '%'}
            y1={Math.random() * 100 + '%'}
            x2={Math.random() * 100 + '%'}
            y2={Math.random() * 100 + '%'}
            stroke="url(#lineGradient)"
            strokeWidth="1"
            className="connection-line"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </svg>
    </div>
  )
}







