'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/** Fades and rises its children once they scroll into view. Visible by default without JS. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'section'
}) {
  const ref = useRef<HTMLElement>(null)
  const [state, setState] = useState<'idle' | 'hidden' | 'shown'>('idle')

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight * 0.92) return // already on screen: never hide it
    setState('hidden')
    // position check rather than an observer: a fast fling can skip an element
    // entirely, and anything at or above the fold must end up visible
    let raf = 0
    const check = () => {
      raf = 0
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        setState('shown')
        window.removeEventListener('scroll', onScroll)
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <Tag
      ref={ref as never}
      className={cn(
        'transition-[opacity,transform,filter] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
        state === 'hidden' && 'translate-y-6 opacity-0 blur-[2px]',
        className
      )}
      style={{ transitionDelay: state === 'shown' ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  )
}
