'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glow?: 'cyan' | 'purple' | 'none'
  padding?: 'sm' | 'md' | 'lg'
  delay?: number
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = 'none',
  padding = 'md',
  delay = 0,
}: GlassCardProps) {
  const glowStyles = {
    cyan: 'hover:shadow-[0_0_40px_rgba(0,212,255,0.1),0_0_80px_rgba(0,212,255,0.04)] hover:border-[rgba(0,212,255,0.2)]',
    purple: 'hover:shadow-[0_0_40px_rgba(139,92,246,0.1),0_0_80px_rgba(139,92,246,0.04)] hover:border-[rgba(139,92,246,0.2)]',
    none: '',
  }

  const paddingStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8 md:p-10',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        'glass rounded-2xl',
        paddingStyles[padding],
        hover && 'glass-hover',
        glow !== 'none' && glowStyles[glow],
        'border-[rgba(255,255,255,0.08)] transition-all duration-500',
        className
      )}
    >
      {children}
    </motion.div>
  )
}
