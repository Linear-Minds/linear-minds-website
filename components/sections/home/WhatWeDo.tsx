'use client'

import { motion } from 'framer-motion'
import { SectionReveal } from '@/components/ui/SectionReveal'
import { Label } from '@/components/ui/AnimatedText'
import { Button } from '@/components/ui/Button'

const STEPS = [
  {
    number: '01',
    title: 'You share a real problem',
    description: 'Something in your daily life, work, or study that feels needlessly complicated or broken.',
    color: '#00d4ff',
  },
  {
    number: '02',
    title: 'We explore the solution space',
    description: 'Our team of young, laser-focused builders digs into the problem from every angle.',
    color: '#8b5cf6',
  },
  {
    number: '03',
    title: 'We build a simple mobile app',
    description: 'An elegant, intuitive solution that fits in your pocket and works the first time.',
    color: '#00d4ff',
  },
  {
    number: '04',
    title: 'The world gets a little simpler',
    description: 'Real impact. Real simplification. One app, one problem, at a time.',
    color: '#8b5cf6',
  },
]

export function WhatWeDo() {
  return (
    <section className="relative py-24 lg:py-32 px-6 section-bg-cyan">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <SectionReveal>
            <Label className="mb-6">How It Works</Label>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-white mb-6">
              We turn everyday problems into{' '}
              <span className="gradient-text">simple mobile solutions.</span>
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <p className="text-[#94a3b8] text-lg leading-relaxed">
              Every great app started as someone&apos;s daily frustration. Share yours and let us
              build the fix.
            </p>
          </SectionReveal>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-[rgba(0,212,255,0.2)] via-[rgba(139,92,246,0.2)] to-transparent" />

          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative flex gap-8 md:gap-12 items-start group"
              >
                {/* Step number bubble */}
                <div
                  className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-sm font-heading font-bold border-2 transition-all duration-300 group-hover:scale-110"
                  style={{
                    borderColor: step.color,
                    color: step.color,
                    background: `rgba(${step.color === '#00d4ff' ? '0,212,255' : '139,92,246'},0.08)`,
                    boxShadow: `0 0 20px ${step.color}22`,
                  }}
                >
                  {step.number}
                </div>

                {/* Content */}
                <div className="flex-1 pb-8 border-b border-[rgba(255,255,255,0.05)] group-last:border-0">
                  <h3 className="font-heading font-semibold text-xl md:text-2xl text-white mb-2 group-hover:text-[#00d4ff] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[#64748b] leading-relaxed max-w-xl">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <SectionReveal delay={0.3}>
          <div className="mt-16 text-center">
            <p className="text-[#64748b] text-sm mb-6 tracking-wide uppercase">
              Ready to simplify something?
            </p>
            <Button href="/welcome" size="lg">
              Share Your Problem →
            </Button>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
