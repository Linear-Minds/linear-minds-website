import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { SceneWrapper } from '@/components/three/SceneWrapper'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Linear Minds — Complexity, Compressed.',
  description:
    'Linear Minds is a youth-led innovation company distilling complex applications into simple, everyday, handheld solutions.',
  keywords: ['Linear Minds', 'mobile apps', 'innovation', 'simplify', 'youth startup'],
  openGraph: {
    title: 'Linear Minds — Complexity, Compressed.',
    description: 'Inspiring a generation of young minds to pursue their goals with a relentless, laser-focused mindset.',
    url: 'https://linearminds.in',
    siteName: 'Linear Minds',
    type: 'website',
  },
  metadataBase: new URL('https://linearminds.in'),
  // Replace the value below with the code from Google Search Console → "HTML tag" method
  // It looks like: <meta name="google-site-verification" content="XXXXXX" />
  // Copy only the content="XXXXXX" part here
  verification: {
    google: 'REPLACE_WITH_YOUR_GOOGLE_VERIFICATION_CODE',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="relative min-h-screen overflow-x-hidden">
        {/* Fixed 3D background — persists across all pages */}
        <div className="fixed inset-0 -z-10">
          <SceneWrapper />
          {/* Radial gradient overlay for legibility */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(0,212,255,0.05)_0%,transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_70%,rgba(139,92,246,0.05)_0%,transparent_60%)]" />
          {/* Dot grid */}
          <div className="absolute inset-0 dot-grid opacity-30" />
          {/* Dark vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(4,4,16,0.5)_100%)]" />
        </div>

        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
