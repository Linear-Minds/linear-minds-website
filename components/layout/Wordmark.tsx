import Image from 'next/image'
import { cn } from '@/lib/utils'

/** The Linear Minds logo: the LM circuit-brain mark with the wordmark set beside it (bold "Linear", regular "Minds", as in the logo). */
export function LogoMark({ className, size = 34, priority = false }: { className?: string; size?: number; priority?: boolean }) {
  return (
    <Image
      src="/logo-mark.png"
      alt=""
      width={Math.round(size * (238 / 192))}
      height={size}
      className={cn('shrink-0', className)}
      priority={priority}
    />
  )
}

export function Wordmark({ className, tone = 'dark', priority = false }: { className?: string; tone?: 'dark' | 'light'; priority?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <LogoMark priority={priority} />
      <span className={cn('translate-y-[2px] text-[1.1rem] tracking-[-0.02em]', tone === 'dark' ? 'text-fg' : 'text-white')}>
        <span className="font-bold">Linear</span> <span className="font-normal">Minds</span>
      </span>
    </span>
  )
}
