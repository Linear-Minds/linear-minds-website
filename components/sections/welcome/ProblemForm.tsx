'use client'

import { useEffect, useId, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button, Arrow } from '@/components/ui/Button'
import { Choice } from '@/components/ui/Choice'
import { submitNetlifyForm } from '@/lib/netlifyForms'

interface FormData {
  name: string
  contact: string
  problem: string
  affected: string
  currentSolution: string
  wouldUseApp: string
}

const EMPTY: FormData = { name: '', contact: '', problem: '', affected: '', currentSolution: '', wouldUseApp: '' }
const USE_OPTIONS = ['Yes, definitely', 'Maybe', 'Not sure']

function Field({
  label,
  htmlFor,
  optional,
  error,
  hint,
  children,
}: {
  label: string
  htmlFor: string
  optional?: boolean
  error?: string | false
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between text-[0.88rem] font-medium text-fg">
        {label}
        {optional && <span className="text-[0.8rem] font-normal text-fg-muted">Optional</span>}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-[0.84rem] text-danger">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-[0.84rem] text-fg-muted">{hint}</p>
      ) : null}
    </div>
  )
}

function Received({ name }: { name: string }) {
  return (
    <div role="status" className="px-6 py-14 text-center md:px-10 md:py-16">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-soft">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-brand" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </div>
      <h2 className="h-section mt-6 text-[1.9rem]">Thanks{name ? `, ${name.split(' ')[0]}` : ''}. We’ve got it.</h2>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-fg-muted">
        Your problem has reached the Linear Minds team. We’ll look at who it affects and how a
        simple app could help, and get back to you on the contact you gave us.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button href="/" variant="secondary">Back to home</Button>
        <Button href="/about">About Linear Minds <Arrow /></Button>
      </div>
    </div>
  )
}

export function ProblemForm() {
  const params = useSearchParams()
  const id = useId()
  const [form, setForm] = useState<FormData>(EMPTY)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [tried, setTried] = useState(false)
  const [botField, setBotField] = useState('')

  // a problem typed into the home-page box arrives prefilled
  useEffect(() => {
    const p = params.get('problem')
    if (p) setForm((f) => (f.problem ? f : { ...f, problem: p.slice(0, 2000) }))
  }, [params])

  const set = (k: keyof FormData, v: string) => setForm((f) => ({ ...f, [k]: v }))
  const missing = {
    problem: !form.problem.trim(),
    wouldUseApp: !form.wouldUseApp,
    name: !form.name.trim(),
    contact: !form.contact.trim(),
  }
  const bad = (k: keyof typeof missing) => tried && missing[k]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    const first = (Object.keys(missing) as (keyof typeof missing)[]).find((k) => missing[k])
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus()
      return
    }
    setLoading(true)
    setError(false)
    try {
      await submitNetlifyForm('problem', { ...form }, botField)
      setSubmitted(true)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
      {submitted ? (
        <Received name={form.name} />
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <p className="hidden" aria-hidden="true">
            <label>
              Leave this empty
              <input name="bot-field" tabIndex={-1} autoComplete="off" value={botField} onChange={(e) => setBotField(e.target.value)} />
            </label>
          </p>

          <div className="space-y-6 p-6 md:p-8">
            <Field
              label="What problem are you facing?"
              htmlFor={`${id}-problem`}
              error={bad('problem') && 'Tell us the problem. It’s the one thing we can’t work without.'}
              hint="What happens, how often, and why it’s a pain."
            >
              <textarea
                id={`${id}-problem`}
                name="problem"
                rows={5}
                value={form.problem}
                onChange={(e) => set('problem', e.target.value)}
                placeholder="Describe the problem in your daily life, studies, work or community…"
                aria-invalid={bad('problem') || undefined}
                className="field resize-y"
              />
            </Field>

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Who does it affect?" htmlFor={`${id}-affected`} optional>
                <input id={`${id}-affected`} name="affected" value={form.affected} onChange={(e) => set('affected', e.target.value)} placeholder="e.g. students, shop owners" className="field" />
              </Field>
              <Field label="How do people cope today?" htmlFor={`${id}-current`} optional>
                <input id={`${id}-current`} name="currentSolution" value={form.currentSolution} onChange={(e) => set('currentSolution', e.target.value)} placeholder="e.g. a notebook, nothing at all" className="field" />
              </Field>
            </div>

            <fieldset>
              <legend className="mb-2.5 text-[0.88rem] font-medium text-fg">Would you use a mobile app for this?</legend>
              <div id={`${id}-wouldUseApp`} tabIndex={-1} className="flex flex-wrap gap-2 outline-none">
                {USE_OPTIONS.map((o) => (
                  <Choice key={o} name="wouldUseApp" value={o} checked={form.wouldUseApp === o} onChange={() => set('wouldUseApp', o)}>
                    {o}
                  </Choice>
                ))}
              </div>
              {bad('wouldUseApp') && <p className="mt-1.5 text-[0.84rem] text-danger">Pick one, even if it’s “Not sure”.</p>}
            </fieldset>

            <div className="grid gap-6 border-t border-line pt-6 md:grid-cols-2">
              <Field label="Your name" htmlFor={`${id}-name`} error={bad('name') && 'Add your name so we know who to reply to.'}>
                <input id={`${id}-name`} name="name" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Arjun Sharma" aria-invalid={bad('name') || undefined} className="field" />
              </Field>
              <Field label="Email or phone" htmlFor={`${id}-contact`} error={bad('contact') && 'Add an email or phone number so we can reach you.'}>
                <input id={`${id}-contact`} name="contact" autoComplete="email" value={form.contact} onChange={(e) => set('contact', e.target.value)} placeholder="you@example.com" aria-invalid={bad('contact') || undefined} className="field" />
              </Field>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-line bg-canvas-subtle px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
            <p className="max-w-sm text-[0.84rem] text-fg-muted">We only use your contact details to reply about this problem.</p>
            <Button type="submit" disabled={loading} className="shrink-0">
              {loading ? 'Sending…' : 'Submit problem'}
              {!loading && <Arrow />}
            </Button>
          </div>
          {error && (
            <p role="alert" className="border-t border-[#f3c7c2] bg-[#fdf2f1] px-6 py-4 text-[0.9rem] text-fg md:px-8">
              Your problem wasn’t sent. Check your connection and try again, or email it to{' '}
              <a href="mailto:info@linearminds.in" className="font-medium underline">info@linearminds.in</a>.
            </p>
          )}
        </form>
      )}
    </div>
  )
}
