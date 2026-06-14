'use client'

import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionReveal } from '@/components/ui/SectionReveal'
import { Label } from '@/components/ui/AnimatedText'
import { LaserLines } from '@/components/ui/LaserLines'
import { Button } from '@/components/ui/Button'

const MINDSET_TRAITS = [
  {
    icon: '🎯',
    title: 'Relentless',
    description: 'We don\'t stop until the problem is solved. Every obstacle is data, not defeat.',
    color: '#00d4ff',
  },
  {
    icon: '🔬',
    title: 'Laser-Focused',
    description: 'We do one thing: simplify. We don\'t chase every trend. We stay locked in on what matters.',
    color: '#8b5cf6',
  },
  {
    icon: '✂️',
    title: 'Simple',
    description: 'Complexity is a bug, not a feature. The best solution is always the simplest one.',
    color: '#00d4ff',
  },
  {
    icon: '⚙️',
    title: 'Useful',
    description: 'Every product we build must solve a real problem for real people. No vanity projects.',
    color: '#8b5cf6',
  },
]

const WHAT_WE_BUILD = [
  { emoji: '📱', title: 'Mobile-first Apps', description: 'Solutions designed for the phone, not shrunk down from desktop.' },
  { emoji: '🧩', title: 'Simple Interfaces', description: 'So intuitive, there\'s no manual needed.' },
  { emoji: '⚡', title: 'Fast Solutions', description: 'From idea to product, we move with urgency.' },
  { emoji: '🌐', title: 'Real-world Impact', description: 'Apps built from actual problems shared by real people like you.' },
]

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen pt-24 pb-20 hero-bg"
    >
      <LaserLines />

      {/* Hero */}
      <section className="relative px-6 py-16 lg:py-24 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Label className="mb-6">About Us</Label>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-heading font-bold leading-[1.05] tracking-tight mb-6"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
          >
            <span className="text-white">Young minds.</span>
            <br />
            <span className="gradient-text">Relentless drive.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-[#94a3b8] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
          >
            Linear Minds is a team of young, ambitious builders on a mission to simplify the
            digital world — one problem at a time.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.2)] to-transparent mb-16" />
      </div>

      {/* Who We Are */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <SectionReveal>
              <Label className="mb-6">Who We Are</Label>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight text-white mb-6">
                A youth-led team with a <span className="gradient-text">relentless mindset.</span>
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.2}>
              <p className="text-[#94a3b8] text-lg leading-relaxed mb-4">
                We are youngsters who got tired of complicated tools, clunky apps, and
                over-engineered solutions to simple problems. So we decided to fix it.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.3}>
              <p className="text-[#64748b] leading-relaxed">
                Linear Minds is built on the belief that the best innovations come from people
                who live the problem — not just study it. We are that generation. We build
                for ourselves, and for everyone like us.
              </p>
            </SectionReveal>
          </div>

          {/* Stats panel */}
          <div className="relative">
            <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.04),transparent_70%)] pointer-events-none rounded-3xl" />
            <GlassCard padding="lg" glow="cyan" className="relative">
              <div className="space-y-6">
                {[
                  { label: 'Founded by', value: 'Young Innovators' },
                  { label: 'Focus', value: 'Mobile Simplification' },
                  { label: 'Approach', value: 'Problem-first, always' },
                  { label: 'Slogan', value: 'Driven to Simplify' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex justify-between items-center pb-4 border-b border-[rgba(255,255,255,0.06)] last:border-0 last:pb-0"
                  >
                    <span className="text-[#64748b] text-sm">{item.label}</span>
                    <span className="text-white font-medium text-sm">{item.value}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(139,92,246,0.2)] to-transparent my-4" />
      </div>

      {/* What We Build */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <SectionReveal>
            <Label className="mb-6">What We Build</Label>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight text-white mb-4">
              Simple tools for a <span className="gradient-text-reverse">complex world.</span>
            </h2>
          </SectionReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHAT_WE_BUILD.map((item, i) => (
            <GlassCard key={i} delay={0.1 + i * 0.1} glow={i % 2 === 0 ? 'cyan' : 'purple'} padding="md">
              <div className="text-3xl mb-4">{item.emoji}</div>
              <h3 className="font-heading font-semibold text-white text-lg mb-2">{item.title}</h3>
              <p className="text-[#64748b] text-sm leading-relaxed">{item.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.15)] to-transparent my-4" />
      </div>

      {/* Why We Exist */}
      <section className="px-6 py-16 max-w-5xl mx-auto text-center">
        <SectionReveal>
          <Label className="mb-6">Why We Exist</Label>
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight text-white mb-8">
            Because the world deserves <span className="gradient-text">better tools.</span>
          </h2>
        </SectionReveal>
        <div className="grid md:grid-cols-3 gap-8 text-left mt-12">
          {[
            {
              heading: 'The Problem with Tech',
              body: 'Most digital tools today are built by large teams optimizing for complexity — more features, more friction, more confusion. Nobody asks if the user actually needed all that.',
            },
            {
              heading: 'Our Observation',
              body: 'The problems that hurt real people the most are rarely unsolvable — they\'re just unsimplified. A focused, well-built mobile app can change someone\'s day, every single day.',
            },
            {
              heading: 'Our Answer',
              body: 'We start with the problem, not the product. We talk to real people, understand their lives, and build the simplest possible solution. Then we do it again.',
            },
          ].map((item, i) => (
            <SectionReveal key={i} delay={0.15 + i * 0.1}>
              <div className="space-y-3">
                <div className="w-8 h-px bg-[#00d4ff] mb-4" />
                <h3 className="font-heading font-semibold text-white text-lg">{item.heading}</h3>
                <p className="text-[#64748b] leading-relaxed text-sm">{item.body}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(139,92,246,0.2)] to-transparent my-4" />
      </div>

      {/* Our Mindset */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <SectionReveal>
            <Label className="mb-6">Our Mindset</Label>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight text-white">
              Four principles. <span className="gradient-text">Zero compromise.</span>
            </h2>
          </SectionReveal>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {MINDSET_TRAITS.map((trait, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.25 } }}
              className="glass rounded-2xl p-8 border border-[rgba(255,255,255,0.08)] hover:border-[rgba(0,212,255,0.2)] transition-all duration-300 group cursor-default"
            >
              <div className="flex items-start gap-5">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 border"
                  style={{
                    borderColor: `${trait.color}30`,
                    background: `${trait.color}10`,
                    boxShadow: `0 0 20px ${trait.color}15`,
                  }}
                >
                  {trait.icon}
                </div>
                <div>
                  <h3
                    className="font-heading font-bold text-2xl mb-2 transition-colors duration-300"
                    style={{ color: trait.color }}
                  >
                    {trait.title}
                  </h3>
                  <p className="text-[#64748b] leading-relaxed">{trait.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-16 text-center">
        <SectionReveal>
          <p className="text-[#64748b] text-sm uppercase tracking-widest mb-4">Believe in simplicity?</p>
          <h3 className="font-heading font-bold text-2xl md:text-3xl text-white mb-8">
            Help us build solutions that actually{' '}
            <span className="gradient-text">matter.</span>
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/welcome" size="lg">Share a Problem</Button>
            <Button href="/contact" variant="outline" size="lg">Get in Touch</Button>
          </div>
        </SectionReveal>
      </section>
    </motion.div>
  )
}
