'use client'

import { motion } from 'framer-motion'
import { Hero } from '@/components/sections/home/Hero'
import { Vision } from '@/components/sections/home/Vision'
import { Mission } from '@/components/sections/home/Mission'
import { WhatWeDo } from '@/components/sections/home/WhatWeDo'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
}

export default function HomePage() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Hero />

      {/* Divider line */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.2)] to-transparent" />
      </div>

      <Vision />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(139,92,246,0.2)] to-transparent" />
      </div>

      <Mission />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.15)] to-transparent" />
      </div>

      <WhatWeDo />
    </motion.div>
  )
}
