'use client'

import { useEffect, useRef, useState } from 'react'
import { Phone } from './Phone'
import { cn } from '@/lib/utils'
import { LogoMark } from '@/components/layout/Wordmark'

/* ---------- the three app screens (concept designs) ---------- */

function ClinicApp() {
  return (
    <div className="flex h-full flex-col px-4 pb-4">
      <p className="mt-3 text-[10px] font-medium text-fg-muted">City Care Clinic</p>
      <p className="text-[19px] font-semibold tracking-[-0.02em]">Your appointment</p>
      <div className="mt-3 rounded-2xl bg-brand p-4 text-white">
        <p className="text-[10px] text-white/75">Your token</p>
        <p className="tnum text-[40px] font-semibold leading-none tracking-[-0.03em]">14</p>
        <div className="mt-3 flex justify-between text-[10px]">
          <span>Now serving <b className="tnum">11</b></span>
          <span className="tnum">~25 min</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/25">
          <div className="h-full w-[72%] rounded-full bg-white" />
        </div>
      </div>
      <p className="mt-4 text-[11px] font-semibold">Tomorrow</p>
      <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[10px] tnum">
        {['9:30', '10:00', '10:30', '11:00', '11:30', '12:00'].map((t, i) => (
          <span key={t} className={cn('rounded-lg border py-1.5', i === 2 ? 'border-brand bg-brand-soft font-semibold text-brand-ink' : 'border-line bg-white text-fg-soft', i === 4 && 'text-fg-muted line-through')}>
            {t}
          </span>
        ))}
      </div>
      <div className="mt-auto rounded-full bg-fg py-2.5 text-center text-[11px] font-semibold text-white">Book 10:30</div>
    </div>
  )
}

function LedgerApp() {
  const rows = [
    ['Ravi K.', '₹1,250', '12 days'],
    ['Meena S.', '₹640', '5 days'],
    ['Anil P.', '₹2,100', '21 days'],
    ['Farah M.', '₹320', '2 days'],
  ]
  return (
    <div className="flex h-full flex-col px-4 pb-4">
      <p className="mt-3 text-[10px] font-medium text-fg-muted">Sharma General Store</p>
      <p className="text-[19px] font-semibold tracking-[-0.02em]">Credit book</p>
      <div className="mt-3 rounded-2xl border border-line bg-white p-4">
        <p className="text-[10px] text-fg-muted">Total to collect</p>
        <p className="tnum text-[30px] font-semibold leading-none tracking-[-0.03em]">₹4,310</p>
        <p className="mt-1.5 text-[10px] font-medium text-brand">4 customers · 1 overdue</p>
      </div>
      <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-white">
        {rows.map(([n, a, d], i) => (
          <li key={n} className="flex items-center gap-2.5 px-3 py-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-canvas-muted text-[10px] font-semibold">{n[0]}</span>
            <span className="flex-1">
              <span className="block text-[11px] font-semibold">{n}</span>
              <span className={cn('block text-[9px]', i === 2 ? 'font-medium text-danger' : 'text-fg-muted')}>{d}</span>
            </span>
            <span className="tnum text-[11px] font-semibold">{a}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto rounded-full bg-fg py-2.5 text-center text-[11px] font-semibold text-white">Send reminders</div>
    </div>
  )
}

function SplitApp() {
  const bills = [
    ['Rent', '₹28,000', 'Paid by Arjun'],
    ['Electricity', '₹2,340', 'Paid by you'],
    ['Wi-Fi', '₹999', 'Paid by Kabir'],
  ]
  return (
    <div className="flex h-full flex-col px-4 pb-4">
      <p className="mt-3 text-[10px] font-medium text-fg-muted">Flat 4B · 4 people</p>
      <p className="text-[19px] font-semibold tracking-[-0.02em]">December</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-2xl bg-brand p-3 text-white">
          <p className="text-[9px] text-white/75">You owe</p>
          <p className="tnum text-[20px] font-semibold tracking-[-0.02em]">₹6,175</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-3">
          <p className="text-[9px] text-fg-muted">Owed to you</p>
          <p className="tnum text-[20px] font-semibold tracking-[-0.02em]">₹1,755</p>
        </div>
      </div>
      <p className="mt-4 text-[11px] font-semibold">Bills</p>
      <ul className="mt-2 space-y-1.5">
        {bills.map(([b, a, p]) => (
          <li key={b} className="flex items-center justify-between rounded-xl border border-line bg-white px-3 py-2.5">
            <span>
              <span className="block text-[11px] font-semibold">{b}</span>
              <span className="block text-[9px] text-fg-muted">{p}</span>
            </span>
            <span className="tnum text-[11px] font-semibold">{a}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto rounded-full bg-fg py-2.5 text-center text-[11px] font-semibold text-white">Settle up</div>
    </div>
  )
}

/* ---------- the "before" collages ---------- */

function Note({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('absolute rounded-xl border border-line bg-white p-3.5 text-[12.5px] shadow-card', className)}>{children}</div>
}

function Bubble({ me, children }: { me?: boolean; children: React.ReactNode }) {
  return (
    <p className={cn('max-w-[85%] rounded-2xl px-3 py-1.5 text-[12px] leading-snug', me ? 'ml-auto bg-[#dcf8c6] text-fg' : 'bg-canvas-muted text-fg')}>
      {children}
    </p>
  )
}

const ruled = 'bg-[repeating-linear-gradient(#fff_0_22px,#e3e8f0_22px_23px)]'

function ClinicBefore() {
  return (
    <>
      <Note className={cn('left-[4%] top-[6%] w-[58%] -rotate-2 font-hand text-[16px] text-[#33415c]', ruled)}>
        <p className="leading-[23px]">10:00 Mr. Rao <span className="line-through">10:30</span></p>
        <p className="leading-[23px]">10:30 Mrs. Iyer ?? called twice</p>
        <p className="leading-[23px] line-through">11:00 Priya</p>
        <p className="leading-[23px]">11:00 Priya (moved)</p>
      </Note>
      <Note className="right-[4%] top-[14%] w-[44%] rotate-2">
        <p className="font-medium text-danger">5 missed calls</p>
        <p className="mt-1 text-fg-muted">Reception · since 9:12</p>
      </Note>
      <Note className="bottom-[10%] left-[14%] w-[66%] rotate-1 space-y-1.5">
        <Bubble>Is doctor sitting today?</Bubble>
        <Bubble>What is my number??</Bubble>
        <Bubble me>Please call reception</Bubble>
      </Note>
    </>
  )
}

function LedgerBefore() {
  return (
    <>
      <Note className={cn('left-[5%] top-[5%] w-[60%] rotate-[-3deg] font-hand text-[16px] text-[#33415c]', ruled)}>
        <p className="leading-[23px]">Ravi — 450 + 800</p>
        <p className="leading-[23px]">Meena 640 (paid?)</p>
        <p className="leading-[23px]">Anil <span className="line-through">1500</span> 2100</p>
        <p className="leading-[23px] text-fg-muted">page 2 missing…</p>
      </Note>
      <Note className="right-[5%] top-[22%] w-[40%] rotate-3">
        <p className="font-medium">Torn page</p>
        <p className="mt-1 text-fg-muted">Oct–Nov entries</p>
      </Note>
      <Note className="bottom-[9%] left-[12%] w-[64%] -rotate-1 space-y-1.5">
        <Bubble>Bhaiya I already paid last week</Bubble>
        <Bubble me>Not written here…</Bubble>
      </Note>
    </>
  )
}

function SplitBefore() {
  return (
    <>
      <Note className="left-[6%] top-[6%] w-[66%] -rotate-2 space-y-1.5">
        <p className="mb-1 text-[11px] font-medium text-fg-muted">Flat 4B 🏠 · 4 members</p>
        <Bubble>who paid wifi this month??</Bubble>
        <Bubble>I paid electricity in Oct</Bubble>
        <Bubble me>I&apos;ll make a sheet</Bubble>
        <Bubble>you said that last month 😐</Bubble>
      </Note>
      <Note className="bottom-[10%] right-[6%] w-[48%] rotate-2">
        <p className="font-medium">rent_FINAL_v3.xlsx</p>
        <p className="mt-1 text-fg-muted">3 versions · nobody agrees</p>
      </Note>
    </>
  )
}

const CASES = [
  { id: 'clinic', tab: 'Clinic queue', problem: 'Appointments live in a notebook. Patients call again and again to ask where they stand.', before: ClinicBefore, app: ClinicApp, result: 'Patients see their token and wait time live, and book the next free slot themselves.' },
  { id: 'shop', tab: 'Shop credit', problem: 'A shop owner tracks customer credit in a diary that gets lost, torn and argued over.', before: LedgerBefore, app: LedgerApp, result: 'Every credit entry in one list, with overdue amounts flagged and reminders in one tap.' },
  { id: 'flat', tab: 'Shared bills', problem: 'Four flatmates split rent and bills over WhatsApp and a spreadsheet nobody trusts.', before: SplitBefore, app: SplitApp, result: 'Who paid, who owes and how much, settled in one screen.' },
]

export function ProblemToApp() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  useEffect(() => {
    if (paused || reduced.current || i >= CASES.length - 1) return
    const t = window.setTimeout(() => setI((x) => x + 1), 7000)
    return () => window.clearTimeout(t)
  }, [i, paused])

  const c = CASES[i]

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)}>
      <div role="tablist" aria-label="Example problems" className="mx-auto flex w-fit gap-1 rounded-full border border-line bg-canvas-subtle p-1">
        {CASES.map((x, k) => (
          <button
            key={x.id}
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={k === i}
            aria-controls="case-panel"
            onClick={() => setI(k)}
            className={cn(
              'relative rounded-full px-4 py-2 text-[0.88rem] font-medium transition-colors',
              k === i ? 'bg-white text-fg shadow-card' : 'text-fg-muted hover:text-fg'
            )}
          >
            {x.tab}
            {k === i && !paused && i < CASES.length - 1 && (
              <span key={i} aria-hidden="true" className="absolute inset-x-4 bottom-1 h-[2px] origin-left rounded-full bg-brand/70 motion-safe:animate-[progress_7s_linear_both]" />
            )}
          </button>
        ))}
      </div>

      <div id="case-panel" role="tabpanel" aria-labelledby={`tab-${c.id}`} className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
        {/* before */}
        <div>
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.08em] text-fg-muted">Before</p>
          <p className="mt-2 max-w-sm text-[1.02rem] leading-relaxed text-fg-soft">{c.problem}</p>
          <div key={`b-${c.id}`} className="relative mt-6 h-[300px] animate-rise rounded-2xl border border-dashed border-line-strong bg-canvas-subtle">
            <c.before />
          </div>
        </div>

        {/* arrow */}
        <div className="flex justify-center" aria-hidden="true">
          <div className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[0.78rem] font-medium text-fg-soft shadow-card lg:flex-col lg:px-2 lg:py-3">
            <LogoMark size={18} />
            <svg viewBox="0 0 16 16" className="h-4 w-4 rotate-90 text-brand lg:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </div>
        </div>

        {/* after */}
        <div className="flex flex-col items-center lg:items-start">
          <p className="self-start text-[0.8rem] font-medium uppercase tracking-[0.08em] text-brand lg:self-auto">After</p>
          <div className="relative mt-4">
            <div key={`a-${c.id}`} className="relative animate-rise">
              <Phone className="w-[240px]">
                <c.app />
              </Phone>
            </div>
          </div>
          <p className="mt-6 max-w-xs text-center text-[0.95rem] leading-relaxed text-fg-soft lg:text-left">{c.result}</p>
        </div>
      </div>
      <p className="mt-10 text-center text-[0.8rem] text-fg-muted">Concept designs to illustrate the approach. Not shipped products or real customers.</p>
    </div>
  )
}
