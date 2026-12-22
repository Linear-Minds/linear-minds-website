import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { ContactForm } from '@/components/sections/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Contact — Linear Minds',
  description: 'Start a project, join the team, or say hello. Email info@linearminds.in.',
}

const DETAILS = [
  ['Email', 'info@linearminds.in', 'mailto:info@linearminds.in'],
  ['Website', 'linearminds.in', null],
  ['Based in', 'India', null],
] as const

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-page px-5 pb-24 pt-14 md:px-8 md:pt-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <PageHeader
            title="Let’s talk."
            intro="A project you want built, a place on the team, or a question. Every message reaches the people who build."
          />
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {DETAILS.map(([k, v, href]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-[0.88rem] text-fg-muted">{k}</dt>
                <dd className="text-[0.95rem] font-medium">
                  {href ? <a href={href} className="hover:underline">{v}</a> : v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <Suspense fallback={<div className="h-[560px] rounded-2xl border border-line bg-white" />}>
          <ContactForm />
        </Suspense>
      </div>
    </div>
  )
}
