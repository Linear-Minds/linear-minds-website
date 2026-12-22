'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Wordmark } from './Wordmark'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/#how', label: 'How it works' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,border-color] duration-200',
        scrolled || open ? 'border-line bg-white/85 backdrop-blur-md' : 'border-transparent bg-white'
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-page items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="Linear Minds, home" className="rounded-lg">
          <Wordmark priority />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => {
            const active = l.href === pathname
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3.5 py-2 text-[0.9rem] transition-colors',
                    active ? 'text-fg' : 'text-fg-muted hover:text-fg'
                  )}
                >
                  {l.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <Button href="/contact?topic=project" variant="ghost" size="sm">
            Start a project
          </Button>
          <Button href="/welcome" variant="primary" size="sm">
            Share a problem
          </Button>
        </div>

        <button
          type="button"
          className="-mr-2 grid h-10 w-10 place-items-center rounded-full text-fg hover:bg-canvas-muted md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3 w-[18px]" aria-hidden="true">
            <span className={cn('absolute left-0 h-[1.5px] w-full bg-fg transition-transform duration-200', open ? 'top-[5px] rotate-45' : 'top-0')} />
            <span className={cn('absolute left-0 h-[1.5px] w-full bg-fg transition-transform duration-200', open ? 'top-[5px] -rotate-45' : 'top-[10px]')} />
          </span>
        </button>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-white px-5 pb-6 pt-2 md:hidden">
        <ul>
          {LINKS.map((l) => (
            <li key={l.href} className="border-b border-line">
              <Link href={l.href} className="block py-3.5 text-[1.05rem] font-medium text-fg">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-5 grid gap-3">
          <Button href="/welcome" size="lg">Share a problem</Button>
          <Button href="/contact?topic=project" variant="secondary" size="lg">Start a project</Button>
        </div>
      </div>
    </header>
  )
}
