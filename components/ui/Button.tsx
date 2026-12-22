import Link from 'next/link'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'brand' | 'ghost' | 'onDark'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  variant?: Variant
  size?: Size
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
  className?: string
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-fg text-white hover:bg-[#2a2a2e] shadow-[0_1px_2px_rgba(10,10,10,0.2)]',
  brand: 'bg-brand text-white hover:bg-brand-hover shadow-[0_1px_2px_rgba(26,107,245,0.35)]',
  secondary: 'bg-white text-fg border border-line-strong hover:border-[#a1a1aa] hover:bg-canvas-subtle',
  ghost: 'text-fg-soft hover:text-fg hover:bg-canvas-muted',
  onDark: 'text-white border border-white/30 bg-white/10 hover:bg-white/20',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[0.875rem]',
  md: 'h-10 px-5 text-[0.9rem]',
  lg: 'h-12 px-6 text-[0.95rem]',
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={cn('h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

export function Button({ children, href, variant = 'primary', size = 'md', type = 'button', disabled, onClick, className }: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
