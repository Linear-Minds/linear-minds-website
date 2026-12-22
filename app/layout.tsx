import type { Metadata, Viewport } from 'next'
import { Geist, Caveat } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Linear Minds — Complexity, Compressed.',
  description:
    'Linear Minds is a youth-led team in India that turns everyday problems into simple mobile apps. Tell us what is needlessly complicated in your day.',
  keywords: ['Linear Minds', 'mobile apps', 'app development India', 'simple apps', 'youth startup'],
  openGraph: {
    title: 'Linear Minds — Complexity, Compressed.',
    description: 'Tell us what is needlessly complicated in your day. We turn everyday problems into simple mobile apps.',
    url: 'https://linearminds.in',
    siteName: 'Linear Minds',
    type: 'website',
  },
  metadataBase: new URL('https://linearminds.in'),
  // Replace with the content="..." value from Google Search Console's HTML tag method
  verification: {
    google: 'REPLACE_WITH_YOUR_GOOGLE_VERIFICATION_CODE',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${caveat.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-canvas text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
