'use client'

import { useEffect, useId, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button, Arrow } from '@/components/ui/Button'
import { Choice } from '@/components/ui/Choice'
import { submitNetlifyForm } from '@/lib/netlifyForms'

const TOPICS = [
  { id: 'project', label: 'A project for us', prompt: 'What should the app do, and who will use it?' },
  { id: 'join', label: 'Joining the team', prompt: 'What do you build, or want to learn to build?' },
  { id: 'other', label: 'Something else', prompt: 'How can we help?' },
] as const

type TopicId = (typeof TOPICS)[number]['id']

export function ContactForm() {
  const params = useSearchParams()
  const id = useId()
  const [topic, setTopic] = useState<TopicId>('project')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [tried, setTried] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [botField, setBotField] = useState('')

  useEffect(() => {
    const t = params.get('topic')
    if (t && TOPICS.some((x) => x.id === t)) setTopic(t as TopicId)
  }, [params])

  const emailOk = /^\S+@\S+\.\S+$/.test(form.email.trim())
  const missing = { name: !form.name.trim(), email: !emailOk, message: !form.message.trim() }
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
      const label = TOPICS.find((t) => t.id === topic)?.label ?? topic
      await submitNetlifyForm('contact', { topic: label, ...form }, botField)
      setSubmitted(true)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div role="status" className="rounded-2xl border border-line bg-white px-6 py-14 text-center shadow-lift">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-soft">
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-brand" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h2 className="h-section mt-6 text-[1.8rem]">Message sent.</h2>
        <p className="mx-auto mt-3 max-w-sm text-fg-muted">
          Thanks{form.name ? `, ${form.name.split(' ')[0]}` : ''}. We’ll reply to {form.email}.
        </p>
      </div>
    )
  }

  const current = TOPICS.find((t) => t.id === topic)!

  return (
    <form onSubmit={handleSubmit} noValidate className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" value={botField} onChange={(e) => setBotField(e.target.value)} />
        </label>
      </p>

      <div className="space-y-6 p-6 md:p-8">
        <fieldset>
          <legend className="mb-2.5 text-[0.88rem] font-medium text-fg">What’s it about?</legend>
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <Choice key={t.id} name="topic" value={t.id} checked={topic === t.id} onChange={() => setTopic(t.id)}>
                {t.label}
              </Choice>
            ))}
          </div>
          <p className="mt-2.5 text-[0.84rem] text-fg-muted">
            Have an everyday problem to share?{' '}
            <Link href="/welcome" className="font-medium text-fg underline decoration-line-strong hover:decoration-fg">
              Use the problem form
            </Link>
            .
          </p>
        </fieldset>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className="mb-1.5 block text-[0.88rem] font-medium">Name</label>
            <input id={`${id}-name`} name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" aria-invalid={bad('name') || undefined} className="field" />
            {bad('name') && <p className="mt-1.5 text-[0.84rem] text-danger">Add your name.</p>}
          </div>
          <div>
            <label htmlFor={`${id}-email`} className="mb-1.5 block text-[0.88rem] font-medium">Email</label>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" aria-invalid={bad('email') || undefined} className="field" />
            {bad('email') && <p className="mt-1.5 text-[0.84rem] text-danger">Enter an email we can reply to, like name@example.com.</p>}
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-message`} className="mb-1.5 block text-[0.88rem] font-medium">Message</label>
          <textarea id={`${id}-message`} name="message" rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={current.prompt} aria-invalid={bad('message') || undefined} className="field resize-y" />
          {bad('message') && <p className="mt-1.5 text-[0.84rem] text-danger">Write a line or two so we know how to help.</p>}
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-line bg-canvas-subtle px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p className="text-[0.84rem] text-fg-muted">We reply from info@linearminds.in.</p>
        <Button type="submit" disabled={loading}>
          {loading ? 'Sending…' : 'Send message'}
          {!loading && <Arrow />}
        </Button>
      </div>
      {error && (
        <p role="alert" className="border-t border-[#f3c7c2] bg-[#fdf2f1] px-6 py-4 text-[0.9rem] md:px-8">
          Your message wasn’t sent. Check your connection and try again, or email{' '}
          <a href="mailto:info@linearminds.in" className="font-medium underline">info@linearminds.in</a>.
        </p>
      )}
    </form>
  )
}
