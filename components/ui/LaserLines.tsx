'use client'

import { motion } from 'framer-motion'

export function LaserLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {/* Horizontal laser lines */}
      {[15, 35, 60, 80].map((top, i) => (
        <motion.div
          key={`h-${i}`}
          className="absolute w-[60%] h-px"
          style={{
            top: `${top}%`,
            left: i % 2 === 0 ? '-60%' : '100%',
            background:
              i % 2 === 0
                ? 'linear-gradient(90deg, transparent, rgba(0,212,255,0.4), rgba(0,212,255,0.8), rgba(0,212,255,0.4), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), rgba(139,92,246,0.8), rgba(139,92,246,0.4), transparent)',
          }}
          animate={{
            x: i % 2 === 0 ? ['0%', '260%'] : ['0%', '-260%'],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: 5 + i * 1.5,
            repeat: Infinity,
            delay: i * 2.5,
            ease: 'linear',
          }}
        />
      ))}

      {/* Vertical laser lines */}
      {[20, 70].map((left, i) => (
        <motion.div
          key={`v-${i}`}
          className="absolute h-[40%] w-px"
          style={{
            left: `${left}%`,
            top: i % 2 === 0 ? '-40%' : '100%',
            background:
              i % 2 === 0
                ? 'linear-gradient(180deg, transparent, rgba(0,212,255,0.5), transparent)'
                : 'linear-gradient(180deg, transparent, rgba(139,92,246,0.5), transparent)',
          }}
          animate={{
            y: i % 2 === 0 ? ['0%', '350%'] : ['0%', '-350%'],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: 7 + i * 2,
            repeat: Infinity,
            delay: i * 3 + 1,
            ease: 'linear',
          }}
        />
      ))}

      {/* Corner glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[radial-gradient(ellipse_at_top_left,rgba(0,212,255,0.06),transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.06),transparent_70%)] pointer-events-none" />
    </div>
  )
}
