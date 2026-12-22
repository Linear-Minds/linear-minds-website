import Link from 'next/link'
import { Wordmark } from './Wordmark'

const COLS = [
  {
    title: 'Company',
    links: [
      ['/about', 'About'],
      ['/#how', 'How it works'],
      ['/contact?topic=join', 'Join the team'],
    ],
  },
  {
    title: 'Get in touch',
    links: [
      ['/welcome', 'Share a problem'],
      ['/contact?topic=project', 'Start a project'],
      ['/contact', 'Contact'],
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas-subtle">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-14 md:grid-cols-[1.6fr_1fr_1fr] md:px-8 md:py-16">
        <div>
          <Link href="/" aria-label="Linear Minds, home" className="inline-block rounded-lg">
            <Wordmark />
          </Link>
          <p className="mt-4 max-w-xs text-[0.9rem] leading-relaxed text-fg-muted">
            Distilling complex applications into simple, everyday, handheld solutions.
          </p>
          <a href="mailto:info@linearminds.in" className="mt-5 inline-block text-[0.9rem] font-medium text-fg hover:underline">
            info@linearminds.in
          </a>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-[0.85rem] font-medium text-fg">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-[0.9rem] text-fg-muted transition-colors hover:text-fg">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-page flex-col gap-2 px-5 py-6 text-[0.85rem] text-fg-muted sm:flex-row sm:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Linear Minds. Based in India.</p>
          <p>Driven to simplify.</p>
        </div>
      </div>
    </footer>
  )
}
