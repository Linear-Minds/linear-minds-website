import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button, Arrow } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'About — Linear Minds',
  description:
    'Linear Minds is a youth-led team in India distilling complex applications into simple, everyday, handheld solutions.',
}

const FACTS = [
  ['Team', 'Youth-led, based in India'],
  ['Focus', 'Simple mobile apps'],
  ['Approach', 'Problem-first, always'],
  ['Slogan', 'Driven to simplify'],
]

const WHY = [
  {
    title: 'The problem with tech',
    body: 'Most digital tools are built by large teams optimising for more: more features, more friction, more confusion. Nobody asks whether the user needed any of it.',
  },
  {
    title: 'What we noticed',
    body: 'The problems that hurt people most are rarely unsolvable. They’re just unsimplified. One focused mobile app can change someone’s day, every day.',
  },
  {
    title: 'Our answer',
    body: 'Start with the problem, not the product. Talk to the people who live it, understand their day, and build the simplest possible fix. Then do it again.',
  },
]

const BUILD = [
  ['Mobile-first apps', 'Designed for the phone, not shrunk down from a desktop.'],
  ['Simple interfaces', 'So clear that nobody needs a manual.'],
  ['Fast delivery', 'From idea to product, we move with urgency.'],
  ['Real-world problems', 'Built from problems real people actually face.'],
]

const PRINCIPLES = [
  ['Relentless', 'We don’t stop until the problem is solved. Every obstacle is data, not defeat.'],
  ['Laser-focused', 'We do one thing: simplify. We don’t chase every trend; we stay locked on what matters.'],
  ['Simple', 'Complexity is a bug, not a feature. The best solution is the simplest one.'],
  ['Useful', 'Every product must solve a real problem for real people. No vanity projects.'],
]

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-page px-5 pb-20 pt-14 md:px-8 md:pb-24 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
          <PageHeader
            title="Young minds. Relentless drive."
            intro="Linear Minds is a team of young builders on a mission to simplify the digital world, one problem at a time."
          />
          <dl className="divide-y divide-line rounded-2xl border border-line bg-canvas-subtle px-6">
            {FACTS.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-[0.88rem] text-fg-muted">{k}</dt>
                <dd className="text-right text-[0.95rem] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-14 grid gap-6 border-t border-line pt-10 text-[1.05rem] leading-relaxed text-fg-soft md:grid-cols-2 md:gap-12">
          <p>
            We got tired of complicated tools, clunky apps and over-engineered answers to simple
            problems. So we decided to fix them.
          </p>
          <p>
            We believe the best innovations come from people who live the problem, not just study
            it. We are that generation. We build for ourselves, and for everyone like us.
          </p>
        </div>
      </section>

      <section aria-labelledby="mission-h" className="border-y border-line bg-canvas-subtle">
        <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-24">
          <h2 id="mission-h" className="text-[0.95rem] font-medium text-brand">Our mission</h2>
          <p className="h-section mt-4 max-w-[22ch] text-[clamp(1.9rem,4.4vw,3.25rem)]">
            Distilling complex applications into simple, everyday, handheld solutions.
          </p>
        </div>
      </section>

      <section aria-labelledby="why-h" className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
        <h2 id="why-h" className="h-section max-w-[18ch] text-[clamp(2rem,4vw,3rem)]">
          Because the world deserves simpler tools.
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {WHY.map((w) => (
            <div key={w.title} className="border-t border-line pt-6">
              <h3 className="text-[1.1rem] font-semibold tracking-[-0.015em]">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-fg-muted">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="build-h" className="border-t border-line">
        <div className="mx-auto grid max-w-page gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 id="build-h" className="h-section max-w-[12ch] text-[clamp(2rem,4vw,3rem)]">What we build.</h2>
          <dl className="divide-y divide-line border-y border-line">
            {BUILD.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <dt className="font-semibold tracking-[-0.01em]">{k}</dt>
                <dd className="text-fg-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="pr-h" className="border-t border-line">
        <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
          <h2 id="pr-h" className="h-section max-w-[18ch] text-[clamp(2rem,4vw,3rem)]">Four principles. Zero compromise.</h2>
          <dl className="mt-12 grid overflow-hidden rounded-2xl border border-line sm:grid-cols-2">
            {PRINCIPLES.map(([t, d], i) => (
              <div
                key={t}
                className={[
                  'p-8',
                  i > 0 ? 'border-t border-line' : '',
                  i === 1 ? 'sm:border-l sm:border-t-0' : '',
                  i === 3 ? 'sm:border-l' : '',
                ].join(' ')}
              >
                <dt className="text-[1.15rem] font-semibold tracking-[-0.015em]">{t}</dt>
                <dd className="mt-2 leading-relaxed text-fg-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="next-h" className="border-t border-line bg-canvas-subtle">
        <div className="mx-auto flex max-w-page flex-col gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-8">
          <h2 id="next-h" className="h-section max-w-[18ch] text-[clamp(1.8rem,3.6vw,2.6rem)]">
            Believe in simple? Work with us.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/welcome" size="lg">Share a problem <Arrow /></Button>
            <Button href="/contact?topic=join" variant="secondary" size="lg">Join the team</Button>
          </div>
        </div>
      </section>
    </>
  )
}
