import Link from 'next/link'
import Image from 'next/image'

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Share a Problem', href: '/welcome' },
]

export function Footer() {
  return (
    <footer className="relative border-t border-[rgba(255,255,255,0.06)] mt-0">
      {/* Glow bar */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.4)] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          {/* Brand with real logo */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo-dark.jpeg"
                alt="Linear Minds"
                width={52}
                height={52}
                className="rounded-xl object-cover shadow-[0_0_20px_rgba(0,212,255,0.2)]"
              />
              <span className="font-heading font-semibold text-white text-lg">
                Linear Minds
              </span>
            </Link>
            <p className="text-[#64748b] text-sm max-w-xs text-center md:text-left leading-relaxed">
              Distilling complex applications into simple, everyday, handheld solutions.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-2">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#64748b] hover:text-[#00d4ff] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-[rgba(255,255,255,0.05)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#475569] text-xs">
            © {new Date().getFullYear()} Linear Minds. All rights reserved.
          </p>
          <p className="text-[#475569] text-xs italic">Driven to Simplify.</p>
        </div>
      </div>
    </footer>
  )
}
