'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionReveal } from '@/components/ui/SectionReveal'
import { Label } from '@/components/ui/AnimatedText'
import { Button } from '@/components/ui/Button'
import { LaserLines } from '@/components/ui/LaserLines'
import { cn } from '@/lib/utils'

interface ContactForm {
  name: string
  email: string
  message: string
}

const CONTACT_ITEMS = [
  {
    icon: '📧',
    label: 'Email',
    value: 'info@linearminds.in',
    color: '#00d4ff',
  },
  {
    icon: '🌐',
    label: 'Website',
    value: 'www.linearminds.in',
    color: '#8b5cf6',
  },
  {
    icon: '📍',
    label: 'Based In',
    value: 'India 🇮🇳',
    color: '#00d4ff',
  },
]

function SuccessMessage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      className="text-center py-12"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        className="w-20 h-20 rounded-full mx-auto mb-6 bg-gradient-to-br from-[rgba(0,212,255,0.15)] to-[rgba(139,92,246,0.15)] border-2 border-[rgba(0,212,255,0.4)] flex items-center justify-center shadow-[0_0_40px_rgba(0,212,255,0.2)]"
      >
        <span className="text-3xl">✓</span>
      </motion.div>
      <h3 className="font-heading font-bold text-2xl text-white mb-3">Message sent!</h3>
      <p className="text-[#94a3b8] max-w-xs mx-auto">
        We&apos;ll get back to you as soon as possible. Thanks for reaching out!
      </p>
    </motion.div>
  )
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (field: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen pt-24 pb-20 hero-bg"
    >
      <LaserLines />

      {/* Hero */}
      <section className="px-6 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Label className="mb-6">Contact</Label>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-heading font-bold leading-tight tracking-tight mb-6"
            style={{ fontSize: 'clamp(2rem, 6vw, 4.5rem)' }}
          >
            <span className="text-white">Let&apos;s build something</span>
            <br />
            <span className="gradient-text">simple and powerful.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-[#94a3b8] text-lg leading-relaxed"
          >
            Got a question, idea, or just want to say hello? We&apos;re always up for a good
            conversation about simplifying the world.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.2)] to-transparent" />
      </div>

      {/* Main grid */}
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Left: Contact info */}
        <div>
          <SectionReveal>
            <h2 className="font-heading font-semibold text-2xl text-white mb-8">
              Reach us directly
            </h2>
          </SectionReveal>

          <div className="space-y-5 mb-12">
            {CONTACT_ITEMS.map((item, i) => (
              <GlassCard key={i} delay={0.1 + i * 0.1} hover padding="md">
                <div className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border"
                    style={{ borderColor: `${item.color}30`, background: `${item.color}10` }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[#64748b] text-xs uppercase tracking-widest mb-0.5">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          <SectionReveal delay={0.4}>
            <div className="glass rounded-2xl p-6 border border-[rgba(255,255,255,0.06)]">
              <h3 className="font-heading font-semibold text-white text-lg mb-3">
                Have a problem to share?
              </h3>
              <p className="text-[#64748b] text-sm leading-relaxed mb-5">
                If you have a real-world problem you&apos;d like us to build a mobile solution
                for, use our dedicated problem submission form.
              </p>
              <Button href="/welcome" variant="outline" size="sm">
                Share Your Problem →
              </Button>
            </div>
          </SectionReveal>
        </div>

        {/* Right: Contact form */}
        <div>
          <SectionReveal delay={0.2}>
            <div className="glass rounded-3xl border border-[rgba(255,255,255,0.08)] overflow-hidden shadow-[0_0_60px_rgba(0,212,255,0.05)]">
              <div className="h-px bg-gradient-to-r from-transparent via-[rgba(139,92,246,0.5)] to-transparent" />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <SuccessMessage key="success" />
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-6 md:p-8 space-y-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-[#94a3b8]">
                          Name <span className="text-[#00d4ff]">*</span>
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          placeholder="Your name"
                          required
                          className={cn('input-glass w-full rounded-xl px-4 py-3 text-sm')}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-[#94a3b8]">
                          Email <span className="text-[#00d4ff]">*</span>
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="your@email.com"
                          required
                          className={cn('input-glass w-full rounded-xl px-4 py-3 text-sm')}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium text-[#94a3b8]">
                        Message <span className="text-[#00d4ff]">*</span>
                      </label>
                      <textarea
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder="Tell us what's on your mind..."
                        required
                        rows={5}
                        className={cn(
                          'input-glass w-full rounded-xl px-4 py-3 text-sm resize-none'
                        )}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={loading || !form.name || !form.email || !form.message}
                      className="w-full justify-center"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                            className="block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                          />
                          Sending...
                        </span>
                      ) : (
                        'Send Message →'
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* Bottom tagline */}
      <section className="px-6 pt-24 pb-8 text-center">
        <SectionReveal delay={0.2}>
          <p className="font-heading font-medium text-2xl md:text-3xl text-white max-w-xl mx-auto leading-snug">
            Every great product started with one honest{' '}
            <span className="gradient-text">conversation.</span>
          </p>
        </SectionReveal>
      </section>
    </motion.div>
  )
}
