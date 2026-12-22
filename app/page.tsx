import { Hero } from '@/components/hero/Hero'
import { ProblemToApp } from '@/components/home/ProblemToApp'
import { Reveal } from '@/components/ui/Reveal'
import { Button, Arrow } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { LogoMark } from '@/components/layout/Wordmark'

/* ---------- bento visuals: small, real-looking interface fragments ---------- */

function TileShare() {
  return (
    <div className="rounded-xl border border-line bg-white p-4 shadow-card">
      <p className="text-[11px] font-medium text-fg-muted">What problem are you facing?</p>
      <p className="mt-2 rounded-lg border border-brand px-3 py-2.5 text-[12.5px] leading-snug text-fg shadow-[0_0_0_3px_rgba(26,107,245,0.12)]">
        Our clinic still books appointments in a notebook. Patients call five times
        <span className="ml-0.5 inline-block h-3.5 w-[1.5px] translate-y-0.5 bg-brand" />
      </p>
      <div className="mt-3 flex items-center justify-between">
        <span className="flex gap-1.5">
          {['Clinic', 'Daily'].map((t) => (
            <span key={t} className="rounded-full bg-canvas-muted px-2 py-0.5 text-[10px] font-medium text-fg-soft">{t}</span>
          ))}
        </span>
        <span className="rounded-full bg-fg px-3 py-1 text-[10.5px] font-medium text-white">Submit</span>
      </div>
    </div>
  )
}

function TileStudy() {
  const notes = [
    ['Who', 'Reception staff, patients', 'bg-[#eef4ff] text-brand-ink'],
    ['Copes with', 'Paper notebook, phone calls', 'bg-[#f4f4f5] text-fg-soft'],
    ['Real pain', 'Same question, 40 calls a day', 'bg-[#fff4e5] text-[#8a4b00]'],
    ['Core job', 'Know your turn without calling', 'bg-[#e9f7ef] text-[#0f6b3a]'],
  ]
  return (
    <div className="grid grid-cols-2 gap-2">
      {notes.map(([k, v, c], i) => (
        <div key={k} className={cn('rounded-xl p-3', c, i % 2 ? 'rotate-[1.2deg]' : '-rotate-[1.2deg]')}>
          <p className="text-[9.5px] font-semibold uppercase tracking-[0.06em] opacity-80">{k}</p>
          <p className="mt-1 text-[12px] font-medium leading-snug">{v}</p>
        </div>
      ))}
    </div>
  )
}

function TileBuild() {
  return (
    <div className="flex items-end justify-center gap-4">
      <div className="w-[112px] rounded-[18px] border-2 border-dashed border-line-strong bg-white p-2.5 text-fg-muted">
        <p className="text-[8px] font-medium">Clinic name</p>
        <div className="mt-1.5 grid h-12 place-items-center rounded-lg border border-dashed border-line-strong text-[8px]">Token number</div>
        <p className="mt-2 text-[8px]">Wait time · queue</p>
        <p className="mt-1 text-[8px]">Free slots</p>
        <div className="mt-2.5 grid h-5 place-items-center rounded-full border border-dashed border-line-strong text-[7.5px]">Book button</div>
      </div>
      <svg viewBox="0 0 24 24" className="mb-14 h-5 w-5 shrink-0 text-fg-muted" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 12h15M14 7l5 5-5 5" /></svg>
      <div className="w-[112px] rounded-[18px] border border-line bg-white p-2.5 shadow-card">
        <p className="text-[8px] font-medium text-fg-muted">City Care Clinic</p>
        <div className="mt-1.5 rounded-lg bg-brand p-2 text-white">
          <p className="text-[7px] opacity-75">Your token</p>
          <p className="tnum text-[18px] font-semibold leading-none">14</p>
        </div>
        <p className="tnum mt-2 text-[8px] font-medium text-fg">Now serving 11 · ~25 min</p>
        <p className="tnum mt-1 text-[8px] text-fg-muted">10:30 · 11:00 · 12:00</p>
        <div className="mt-2.5 grid h-5 place-items-center rounded-full bg-fg text-[7.5px] font-semibold text-white">Book 10:30</div>
      </div>
    </div>
  )
}

function TileReply() {
  return (
    <div className="space-y-2">
      <div className="flex gap-3 rounded-xl border border-line bg-white p-3.5 shadow-card">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-white"><LogoMark size={18} /></span>
        <div className="min-w-0">
          <p className="flex items-baseline justify-between gap-3 text-[12px] font-semibold">
            Linear Minds <span className="text-[10px] font-normal text-fg-muted">now</span>
          </p>
          <p className="truncate text-[12px] text-fg">Re: Clinic appointments</p>
          <p className="truncate text-[11px] text-fg-muted">Thanks for sharing this. We’d like to ask you a few questions…</p>
        </div>
      </div>
      <div className="mx-3 h-9 rounded-xl border border-line bg-white/70" />
    </div>
  )
}

const BENTO = [
  { title: 'You share a problem', body: 'Describe what’s needlessly complicated. It comes straight to our team, no sign-up needed.', visual: <TileShare />, span: 'md:col-span-4' },
  { title: 'We study it', body: 'Who it affects, how they cope today, where the real friction is.', visual: <TileStudy />, span: 'md:col-span-2' },
  { title: 'We design the simplest app', body: 'One focused job, built mobile-first, so obvious nobody needs a manual.', visual: <TileBuild />, span: 'md:col-span-2' },
  { title: 'We get back to you', body: 'We reply on the email or phone number you gave us.', visual: <TileReply />, span: 'md:col-span-4' },
]

/* ---------- dark section content ---------- */

const BUILD = [
  { title: 'Mobile-first', body: 'Designed for the phone in your hand, not shrunk down from a desktop.' },
  { title: 'One job per app', body: 'We cut every feature that doesn’t serve the core task.' },
  { title: 'No manual needed', body: 'If it needs explaining, we haven’t simplified it enough.' },
  { title: 'Built with the people who live it', body: 'Every app starts from a real problem, shared by a real person.' },
]

const PRINCIPLES = [
  ['Relentless', 'We don’t stop until the problem is solved.'],
  ['Laser-focused', 'We do one thing: simplify.'],
  ['Simple', 'Complexity is a bug, not a feature.'],
  ['Useful', 'Real problems for real people. No vanity projects.'],
]

function MenuCollapse() {
  const items = ['Dashboard', 'Reports', 'Settings', 'Exports', 'Filters', 'Integrations', 'Admin', 'Logs']
  return (
    <div className="relative flex items-center justify-center gap-3 sm:gap-6">
      <ul className="w-[118px] space-y-1 sm:w-[150px] rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
        {items.map((it) => (
          <li key={it} className="rounded-md px-2 py-1 text-[11px] text-white/45 line-through decoration-white/25">{it}</li>
        ))}
      </ul>
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-white/40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 12h15M14 7l5 5-5 5" /></svg>
      <div className="grid w-[132px] place-items-center rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center sm:w-[150px] sm:p-5">
        <span className="rounded-full bg-brand px-5 py-2.5 text-[12px] font-semibold text-white">Book a slot</span>
        <span className="mt-3 text-[10px] text-white/45">the one thing that matters</span>
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Showcase */}
      <section aria-labelledby="show-h" className="border-t border-line">
        <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 id="show-h" className="h-section text-[clamp(2rem,4.4vw,3.25rem)]">Problem in. Simple app out.</h2>
            <p className="mt-4 text-[1.08rem] leading-relaxed text-fg-muted">
              We’re a youth-led team in India. Here’s the everyday chaos people put up with, and the kind of focused app we design to replace it.
            </p>
          </Reveal>
          <Reveal className="mt-12" delay={100}>
            <ProblemToApp />
          </Reveal>
        </div>
      </section>

      {/* How it works: bento */}
      <section id="how" aria-labelledby="how-h" className="scroll-mt-16 border-t border-line bg-canvas-subtle">
        <div className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
          <Reveal className="grid gap-6 md:grid-cols-2 md:items-end">
            <h2 id="how-h" className="h-section max-w-[16ch] text-[clamp(2rem,4.4vw,3.25rem)]">
              From everyday problem to simple app.
            </h2>
            <p className="max-w-md text-[1.05rem] leading-relaxed text-fg-muted md:justify-self-end">
              Every useful app starts as someone’s daily frustration. Here’s what happens after you share yours.
            </p>
          </Reveal>
          <ol className="mt-14 grid gap-4 md:grid-cols-6">
            {BENTO.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 80} className={cn('flex flex-col overflow-hidden rounded-2xl border border-line bg-white', b.span)}>
                <div className="relative flex min-h-[220px] items-center justify-center bg-[radial-gradient(ellipse_at_top,#f4f7ff,transparent_70%)] px-6 py-8 md:px-10">
                  <div className="w-full max-w-[340px]">{b.visual}</div>
                </div>
                <div className="border-t border-line p-6 md:p-7">
                  <p className="flex items-baseline gap-3">
                    <span className="tnum text-[0.8rem] font-medium text-brand">0{i + 1}</span>
                    <span className="text-[1.08rem] font-semibold tracking-[-0.015em]">{b.title}</span>
                  </p>
                  <p className="mt-2 text-[0.94rem] leading-relaxed text-fg-muted">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* What we build: dark */}
      <section aria-labelledby="build-h" className="relative overflow-hidden bg-[#08090b] text-white">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto max-w-page px-5 py-24 md:px-8 md:py-32">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 id="build-h" className="h-section text-[clamp(2.1rem,4.8vw,3.5rem)]">
              Built to be obvious.
            </h2>
            <p className="mt-4 text-[1.08rem] leading-relaxed text-white/60">
              Our mission is distilling complex applications into simple, everyday, handheld
              solutions. Here’s what that means in every app we make.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-4 md:grid-cols-5">
            <Reveal className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:col-span-3 md:p-9">
              <MenuCollapse />
              <h3 className="mt-9 text-[1.15rem] font-semibold tracking-[-0.015em]">{BUILD[1].title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-white/60">{BUILD[1].body}</p>
            </Reveal>
            <Reveal delay={80} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:col-span-2 md:p-9">
              <div className="mx-auto w-[132px] rounded-[22px] border border-white/15 bg-[#141518] p-2" aria-hidden="true">
                <div className="rounded-[15px] bg-[#fafafa] px-2.5 pb-2.5 pt-3 text-fg">
                  <p className="text-[8px] font-medium text-fg-muted">Sharma General Store</p>
                  <p className="text-[11px] font-semibold tracking-[-0.01em]">Credit book</p>
                  <p className="tnum mt-1.5 text-[17px] font-semibold leading-none tracking-[-0.02em]">₹4,310</p>
                  <p className="mt-0.5 text-[7px] font-medium text-brand">4 customers · 1 overdue</p>
                  <div className="mt-2 space-y-1">
                    {[['Ravi K.', '₹1,250'], ['Meena S.', '₹640'], ['Anil P.', '₹2,100']].map(([n, a]) => (
                      <div key={n} className="flex justify-between rounded-md bg-white px-1.5 py-1 text-[7.5px] font-medium shadow-[0_0_0_1px_rgba(10,10,10,0.06)]">
                        <span>{n}</span>
                        <span className="tnum">{a}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 rounded-full bg-fg py-1 text-center text-[7.5px] font-semibold text-white">Send reminders</div>
                </div>
              </div>
              <h3 className="mt-9 text-[1.15rem] font-semibold tracking-[-0.015em]">{BUILD[0].title}</h3>
              <p className="mt-2 leading-relaxed text-white/60">{BUILD[0].body}</p>
            </Reveal>
            <Reveal delay={40} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:col-span-2 md:p-9">
              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="h-2 w-8 rounded-full bg-brand" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="ml-auto rounded-full border border-white/15 px-3 py-1 text-[11px] text-white/45 line-through">Skip tutorial</span>
              </div>
              <h3 className="mt-9 text-[1.15rem] font-semibold tracking-[-0.015em]">{BUILD[2].title}</h3>
              <p className="mt-2 leading-relaxed text-white/60">{BUILD[2].body}</p>
            </Reveal>
            <Reveal delay={120} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:col-span-3 md:p-9">
              <div className="flex flex-col gap-2" aria-hidden="true">
                <p className="max-w-[75%] rounded-2xl bg-white/[0.07] px-3.5 py-2 text-[12.5px] text-white/80">I miss half the college notices. They’re on six WhatsApp groups.</p>
                <p className="ml-auto max-w-[75%] rounded-2xl bg-brand px-3.5 py-2 text-[12.5px] text-white">Which ones matter most to you? Let’s start there.</p>
              </div>
              <p className="mt-2 text-[11px] text-white/40">Illustrative conversation</p>
              <h3 className="mt-9 text-[1.15rem] font-semibold tracking-[-0.015em]">{BUILD[3].title}</h3>
              <p className="mt-2 leading-relaxed text-white/60">{BUILD[3].body}</p>
            </Reveal>
          </div>

          <Reveal className="mt-20 border-t border-white/10 pt-14">
            <blockquote className="mx-auto max-w-3xl text-center">
              <p className="h-section text-[clamp(1.5rem,3vw,2.2rem)] text-white">
                “Inspiring a generation of young minds to pursue their goals with a relentless,
                laser-focused mindset.”
              </p>
              <footer className="mt-4 text-[0.92rem] text-white/50">Our vision</footer>
            </blockquote>
            <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {PRINCIPLES.map(([t, d]) => (
                <div key={t} className="bg-[#08090b] p-6">
                  <dt className="font-semibold tracking-[-0.01em]">{t}</dt>
                  <dd className="mt-1.5 text-[0.92rem] leading-relaxed text-white/55">{d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Two audiences */}
      <section aria-label="Work with us" className="border-b border-line">
        <div className="mx-auto grid max-w-page gap-4 px-5 py-20 md:grid-cols-2 md:px-8 md:py-24">
          <Reveal className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-8 shadow-card md:p-10">
            <h2 className="h-section text-[1.9rem]">Need an app built?</h2>
            <p className="mt-3 flex-1 leading-relaxed text-fg-muted">
              Businesses and teams bring us their own projects. Tell us what your people struggle with, and we’ll talk
              about the simplest app that fixes it.
            </p>
            <div className="mt-8">
              <Button href="/contact?topic=project" variant="brand">Start a project <Arrow /></Button>
            </div>
          </Reveal>
          <Reveal delay={80} className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-8 shadow-card md:p-10">
            <h2 className="h-section text-[1.9rem]">Young and want to build?</h2>
            <p className="mt-3 flex-1 leading-relaxed text-fg-muted">
              Linear Minds is youth-led. Students and young developers: work on real problems, and
              tell us what you build or want to learn.
            </p>
            <div className="mt-8">
              <Button href="/contact?topic=join" variant="secondary">Join the team <Arrow /></Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Close */}
      <section aria-labelledby="close-h" className="px-5 py-20 md:px-8 md:py-24">
        <Reveal className="relative mx-auto max-w-page overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a6bf5] via-[#1557d6] to-[#0b2f7a] px-6 py-20 text-center text-white md:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" aria-hidden="true" />
          <div className="relative">
            <h2 id="close-h" className="h-display mx-auto max-w-[16ch] text-[clamp(2.2rem,5vw,3.75rem)]">
              Got a problem worth simplifying?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[1.08rem] text-white/80">Complexity, compressed. Tell us about it in a minute.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/welcome" size="lg" variant="secondary" className="border-white">
                Share a problem <Arrow />
              </Button>
              <Button href="/about" size="lg" variant="onDark">
                About Linear Minds
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
