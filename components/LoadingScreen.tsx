'use client'

import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-exequon-black flex items-center justify-center z-50">
      <div className="text-center">
        <motion.h1
          className="text-6xl font-bold mb-4 glow-text"
          animate={{
            textShadow: [
              '0 0 10px rgba(58, 166, 255, 0.8)',
              '0 0 20px rgba(58, 166, 255, 1)',
              '0 0 10px rgba(58, 166, 255, 0.8)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          EXEQUON
        </motion.h1>
        <motion.div
          className="flex gap-2 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-exequon-blue rounded-full"
              animate={{
                y: [0, -10, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  )
}







