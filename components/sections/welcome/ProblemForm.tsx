'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface FormData {
  name: string
  contact: string
  problem: string
  affected: string
  currentSolution: string
  wouldUseApp: string
}

const initialForm: FormData = {
  name: '',
  contact: '',
  problem: '',
  affected: '',
  currentSolution: '',
  wouldUseApp: '',
}

function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  required,
  type = 'text',
}: {
  label: string
  name: keyof FormData
  value: string
  onChange: (name: keyof FormData, value: string) => void
  placeholder: string
  required?: boolean
  type?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-[#94a3b8]">
        {label}
        {required && <span className="text-[#00d4ff] ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        required={required}
        className={cn(
          'input-glass w-full rounded-xl px-4 py-3 text-sm',
          'placeholder:text-[rgba(148,163,184,0.4)]'
        )}
      />
    </div>
  )
}

function TextareaField({
  label,
  name,
  value,
  onChange,
  placeholder,
  required,
  rows = 3,
}: {
  label: string
  name: keyof FormData
  value: string
  onChange: (name: keyof FormData, value: string) => void
  placeholder: string
  required?: boolean
  rows?: number
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-[#94a3b8]">
        {label}
        {required && <span className="text-[#00d4ff] ml-1">*</span>}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={cn(
          'input-glass w-full rounded-xl px-4 py-3 text-sm resize-none',
          'placeholder:text-[rgba(148,163,184,0.4)]'
        )}
      />
    </div>
  )
}

function SuccessState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      className="text-center py-12 px-8"
    >
      {/* Animated checkmark */}
      <div className="relative mx-auto w-24 h-24 mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-[rgba(0,212,255,0.15)] to-[rgba(139,92,246,0.15)] border-2 border-[rgba(0,212,255,0.4)] flex items-center justify-center shadow-[0_0_40px_rgba(0,212,255,0.2)]"
        >
          <motion.svg
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
            className="w-10 h-10"
            viewBox="0 0 40 40"
            fill="none"
          >
            <motion.path
              d="M8 20L16 28L32 12"
              stroke="#00d4ff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
            />
          </motion.svg>
        </motion.div>

        {/* Ripple rings */}
        {[1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border border-[rgba(0,212,255,0.3)]"
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 1.8 + i * 0.4, opacity: 0 }}
            transition={{
              delay: 0.6 + i * 0.2,
              duration: 1.2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          />
        ))}
      </div>

      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="font-heading font-bold text-2xl text-white mb-3"
      >
        We&apos;ve got your problem!
      </motion.h3>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85 }}
        className="text-[#94a3b8] leading-relaxed max-w-sm mx-auto mb-8"
      >
        Thank you for sharing. Our team will explore your problem and look into building a
        simple mobile solution. You&apos;ll hear from us soon.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <Button href="/" variant="outline">
          ← Back to Home
        </Button>
      </motion.div>
    </motion.div>
  )
}

export function ProblemForm() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (name: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="glass rounded-3xl border border-[rgba(255,255,255,0.08)] overflow-hidden shadow-[0_0_80px_rgba(0,212,255,0.06),0_0_160px_rgba(139,92,246,0.04)]">
      {/* Card top glow bar */}
      <div className="h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.5)] to-transparent" />

      <AnimatePresence mode="wait">
        {submitted ? (
          <SuccessState key="success" />
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="p-6 md:p-10"
          >
            <div className="grid md:grid-cols-2 gap-5">
              {/* Name */}
              <InputField
                label="Your Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Arjun Sharma"
                required
              />

              {/* Contact */}
              <InputField
                label="Email or Phone"
                name="contact"
                value={form.contact}
                onChange={handleChange}
                placeholder="email@example.com or +91 98765..."
                required
              />

              {/* Problem */}
              <div className="md:col-span-2">
                <TextareaField
                  label="What problem are you facing?"
                  name="problem"
                  value={form.problem}
                  onChange={handleChange}
                  placeholder="Describe the problem in your daily life, studies, work, or society..."
                  required
                  rows={4}
                />
              </div>

              {/* Affected */}
              <TextareaField
                label="Who is affected by this problem?"
                name="affected"
                value={form.affected}
                onChange={handleChange}
                placeholder="e.g. Students, small business owners, healthcare workers..."
                rows={3}
              />

              {/* Current solution */}
              <TextareaField
                label="How are you solving it currently?"
                name="currentSolution"
                value={form.currentSolution}
                onChange={handleChange}
                placeholder="e.g. Using spreadsheets, manual processes, nothing at all..."
                rows={3}
              />

              {/* Would use app */}
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-[#94a3b8] mb-3">
                  Would you use a mobile app for this?
                  <span className="text-[#00d4ff] ml-1">*</span>
                </p>
                <div className="flex gap-3 flex-wrap">
                  {['Yes, definitely!', 'Maybe', 'Not sure'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleChange('wouldUseApp', option)}
                      className={cn(
                        'px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-200',
                        form.wouldUseApp === option
                          ? 'border-[rgba(0,212,255,0.6)] bg-[rgba(0,212,255,0.12)] text-[#00d4ff] shadow-[0_0_16px_rgba(0,212,255,0.15)]'
                          : 'border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] text-[#64748b] hover:border-[rgba(255,255,255,0.2)] hover:text-white'
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button
                type="submit"
                size="lg"
                disabled={loading || !form.name || !form.contact || !form.problem || !form.wouldUseApp}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      className="block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Submitting...
                  </span>
                ) : (
                  'Submit Your Problem →'
                )}
              </Button>
              <p className="text-[#475569] text-xs">
                Your submission helps us build solutions that matter.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
