'use client'

import { motion } from 'framer-motion'
import { ProblemForm } from '@/components/sections/welcome/ProblemForm'
import { LaserLines } from '@/components/ui/LaserLines'
import { Label } from '@/components/ui/AnimatedText'

export default function WelcomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen pt-24 pb-20 px-6 hero-bg"
    >
      <LaserLines />

      <div className="max-w-3xl mx-auto">
        {/* Hero header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Label className="mb-6">Problem → Solution</Label>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-heading font-bold leading-[1.05] tracking-tight mb-6"
            style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}
          >
            <span className="text-white">Tell us the problem.</span>
            <br />
            <span className="gradient-text">We&apos;ll simplify the solution.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[#94a3b8] text-lg leading-relaxed max-w-xl mx-auto"
          >
            Share a real problem you face in your daily life, studies, work, or society.
            Linear Minds explores every submission and builds simple mobile apps to solve
            what matters most.
          </motion.p>
        </div>

        {/* How it works — mini steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
        >
          {[
            { icon: '💬', text: 'Share your problem' },
            { icon: '🧠', text: 'We explore solutions' },
            { icon: '📱', text: 'We build the app' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-[#64748b]">
              <span className="text-base">{item.icon}</span>
              <span>{item.text}</span>
              {i < 2 && (
                <span className="hidden sm:block text-[rgba(255,255,255,0.15)] ml-2">→</span>
              )}
            </div>
          ))}
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <ProblemForm />
        </motion.div>
      </div>
    </motion.div>
  )
}
