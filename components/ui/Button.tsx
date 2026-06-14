'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'

interface ButtonProps {
  children: React.ReactNode
  variant?: ButtonVariant
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] text-white shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] hover:scale-[1.03]',
  secondary:
    'bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] text-white hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(0,212,255,0.3)] hover:scale-[1.03]',
  ghost:
    'text-[#94a3b8] hover:text-white hover:bg-[rgba(255,255,255,0.06)] hover:scale-[1.02]',
  outline:
    'border border-[rgba(0,212,255,0.4)] text-[#00d4ff] hover:bg-[rgba(0,212,255,0.08)] hover:border-[rgba(0,212,255,0.7)] hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(0,212,255,0.15)]',
}

const sizeStyles = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className,
  type = 'button',
  disabled = false,
  size = 'md',
}: ButtonProps) {
  const baseStyles = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 cursor-pointer select-none whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(0,212,255,0.5)]',
    sizeStyles[size],
    variantStyles[variant],
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    className
  )

  if (href) {
    return (
      <motion.div whileTap={{ scale: 0.97 }}>
        <Link href={href} className={baseStyles}>
          {children}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseStyles}
    >
      {children}
    </motion.button>
  )
}
