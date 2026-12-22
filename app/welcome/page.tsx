import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ProblemForm } from '@/components/sections/welcome/ProblemForm'
import { PageHeader } from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Share a problem — Linear Minds',
  description: 'Tell Linear Minds about an everyday problem that feels needlessly complicated. We turn real problems into simple mobile apps.',
}

const NEXT = [
  ['It reaches our team', 'Every submission is read by the people who build.'],
  ['We study the problem', 'Who it affects, how they cope, and where it hurts.'],
  ['We get back to you', 'On the email or phone number you give us.'],
]

export default function WelcomePage() {
  return (
    <div className="mx-auto max-w-page px-5 pb-24 pt-14 md:px-8 md:pt-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <PageHeader
            title="Tell us the problem."
            intro="Share a real problem from your daily life, studies, work or community. The clearer you describe it, the simpler the app we can design for it."
          />
          <ol className="mt-10 space-y-5">
            {NEXT.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="tnum grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line-strong text-[0.8rem] font-medium text-fg-soft">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[0.95rem] font-medium text-fg">{t}</p>
                  <p className="text-[0.9rem] text-fg-muted">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Suspense fallback={<div className="h-[620px] rounded-2xl border border-line bg-white" />}>
          <ProblemForm />
        </Suspense>
      </div>
    </div>
  )
}
