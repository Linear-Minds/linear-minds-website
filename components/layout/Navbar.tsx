'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-[rgba(4,4,16,0.92)] backdrop-blur-2xl border-b border-[rgba(255,255,255,0.07)] shadow-[0_8px_40px_rgba(0,0,0,0.5)]'
            : 'bg-transparent'
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">

          {/* ── Logo ───────────────────────────────────────────────────────── */}
          {/*
              Image: 1412×1114px (aspect 1.2675), mark y:7%-64%, text y:70%+
              Container 80×48px, backgroundSize 115% → rendered 92×72.6px
                 X: overflow 12px, 50% → shows 6.5%-93.5% → mark (18%-82%) fully visible ✓
                 Y: 48/72.6 = 66.1% → mark bottom (64%=46.5px) inside, text (70%=50.8px) hidden ✓
          */}
          <Link href="/" className="group flex-shrink-0" aria-label="Linear Minds home">
            <div
              className="rounded-xl overflow-hidden border border-[rgba(0,212,255,0.2)] shadow-[0_0_14px_rgba(0,212,255,0.25)] group-hover:shadow-[0_0_26px_rgba(0,212,255,0.55)] transition-all duration-300"
              style={{
                width: '80px',
                height: '80px',
                backgroundImage: 'url("/logo-dark.jpeg")',
                backgroundSize: '115%',
                backgroundPosition: '50% 0%',
                backgroundRepeat: 'no-repeat',
              }}
            />
          </Link>

          {/* ── Desktop nav links ──────────────────────────────────────────── */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                    pathname === link.href
                      ? 'text-white bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.2)]'
                      : 'text-[#94a3b8] hover:text-white hover:bg-[rgba(255,255,255,0.06)]'
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* ── CTA + hamburger ────────────────────────────────────────────── */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button href="/welcome" size="sm">Share a Problem</Button>
            </div>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] rounded-lg hover:bg-[rgba(255,255,255,0.06)] transition-colors"
              aria-label="Toggle menu"
            >
              <motion.span animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-[1.5px] bg-white rounded-full origin-center" />
              <motion.span animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                className="block w-5 h-[1.5px] bg-white rounded-full" />
              <motion.span animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-[1.5px] bg-white rounded-full origin-center" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* ── Mobile full-screen menu ─────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-40 bg-[rgba(4,4,16,0.97)] backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 }}
              className="mb-2"
            >
              <Image
                src="/logo-dark.jpeg"
                alt="Linear Minds"
                width={110}
                height={110}
                className="rounded-2xl shadow-[0_0_30px_rgba(0,212,255,0.25)]"
              />
            </motion.div>

            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.08 }}
              >
                <Link
                  href={link.href}
                  className={cn(
                    'text-3xl font-heading font-bold transition-colors duration-200',
                    pathname === link.href ? 'text-[#00d4ff]' : 'text-white hover:text-[#00d4ff]'
                  )}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38 }}
            >
              <Button href="/welcome" size="lg">Share a Problem</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
