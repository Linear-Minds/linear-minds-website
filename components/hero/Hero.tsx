'use client'

import { useCallback, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Arrow } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const AssemblyScene = dynamic(() => import('./AssemblyScene').then((m) => m.AssemblyScene), { ssr: false })

const SUGGESTIONS: [string, string][] = [
  ['Clinic appointments', 'Our clinic still books appointments in a notebook'],
  ['Splitting bills', 'Splitting rent and bills between flatmates ends in arguments'],
  ['College notices', 'College notices arrive on six different WhatsApp groups'],
]

export function Hero() {
  const router = useRouter()
  const [problem, setProblem] = useState('')
  const [error, setError] = useState(false)
  const [failed, setFailed] = useState(false)
  const onFail = useCallback(() => setFailed(true), [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = problem.trim()
    if (text.length < 4) {
      setError(true)
      return
    }
    router.push(`/welcome?problem=${encodeURIComponent(text)}`)
  }

  return (
    <section className="relative overflow-hidden">
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-page px-5 pt-12 text-center md:px-8 md:pt-10">
        <h1 className="h-display mx-auto max-w-[17ch] animate-rise text-[clamp(2.6rem,6.4vw,4.75rem)]">
          Everyday problems, turned into simple apps.
        </h1>
        <p className="mx-auto mt-5 max-w-[48rem] animate-rise text-[1.1rem] leading-relaxed text-fg-muted [animation-delay:80ms] md:text-[1.2rem]">
          Tell us what slows down your day. We’ll design the simple app that fixes it.
        </p>

        <form onSubmit={submit} noValidate className="mx-auto mt-8 max-w-[38rem] animate-rise text-left [animation-delay:160ms]">
          <label htmlFor="hero-problem" className="sr-only">
            Describe a problem you face
          </label>
          <div
            className={cn(
              'flex items-center gap-2 rounded-2xl border bg-white p-2 pl-4 shadow-lift transition-[border-color,box-shadow]',
              error ? 'border-danger' : 'border-line-strong focus-within:border-brand focus-within:shadow-[0_0_0_4px_rgba(26,107,245,0.14),0_16px_40px_-12px_rgba(10,10,10,0.14)]'
            )}
          >
            <input
              id="hero-problem"
              value={problem}
              onChange={(e) => {
                setProblem(e.target.value)
                if (error) setError(false)
              }}
              placeholder="Describe a problem you face…"
              autoComplete="off"
              maxLength={600}
              aria-invalid={error || undefined}
              aria-describedby={error ? 'hero-error' : undefined}
              className="min-w-0 flex-1 bg-transparent py-2.5 text-[1rem] text-fg outline-none placeholder:text-[#71717a]"
            />
            <button
              type="submit"
              className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-fg px-4 text-[0.92rem] font-medium text-white transition-colors hover:bg-[#2a2a2e] active:scale-[0.98] sm:px-5"
            >
              Send
              <Arrow />
            </button>
          </div>
          {error ? (
            <p id="hero-error" className="mt-2.5 pl-1 text-[0.88rem] text-danger">
              Write a few words about the problem first.
            </p>
          ) : (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[0.82rem] text-fg-muted">Try:</span>
              {SUGGESTIONS.map(([label, text]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setProblem(text)}
                  className="rounded-full border border-line bg-white px-3 py-1 text-[0.82rem] text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </form>

        <p className="mt-5 animate-rise text-[0.9rem] text-fg-muted [animation-delay:220ms]">
          Have a project for us instead?{' '}
          <Link href="/contact?topic=project" className="font-medium text-fg underline decoration-line-strong hover:decoration-fg">
            Start a project
          </Link>
        </p>
      </div>

      <div className="relative mx-auto -mt-10 h-[420px] max-w-page md:h-[480px]">
        {failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/hero-still.png" alt="" className="absolute inset-0 h-full w-full object-contain" />
        ) : (
          <AssemblyScene onFail={onFail} className="absolute inset-0" />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" aria-hidden="true" />
      </div>
    </section>
  )
}
