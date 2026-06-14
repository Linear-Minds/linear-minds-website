'use client'

import { motion } from 'framer-motion'
import { SectionReveal } from '@/components/ui/SectionReveal'
import { Label } from '@/components/ui/AnimatedText'

const PILLARS = [
  {
    icon: '⚡',
    title: 'Distil',
    description: 'We strip away complexity to find the essential core of every problem.',
  },
  {
    icon: '📱',
    title: 'Build',
    description: 'We craft intuitive mobile apps that fit naturally into daily life.',
  },
  {
    icon: '🚀',
    title: 'Deliver',
    description: 'We ship solutions that are simple enough for everyone, powerful enough for anyone.',
  },
]

export function Mission() {
  return (
    <section className="relative py-24 lg:py-32 px-6 section-bg-purple">
      {/* Section glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_50%,rgba(139,92,246,0.05),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <SectionReveal>
            <Label className="mb-6">Our Mission</Label>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-white mb-6">
              Complexity is the enemy.{' '}
              <span className="gradient-text-reverse">Simplicity</span> is our weapon.
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <p className="text-[#94a3b8] text-lg leading-relaxed">
              Our mission is to distil complex applications into simple, everyday, handheld
              solutions — tools you actually want to use, every single day.
            </p>
          </SectionReveal>
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="glass rounded-2xl p-8 border border-[rgba(255,255,255,0.08)] hover:border-[rgba(0,212,255,0.2)] transition-all duration-300 group cursor-default"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[rgba(0,212,255,0.12)] to-[rgba(139,92,246,0.12)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-2xl mb-6 group-hover:shadow-[0_0_20px_rgba(0,212,255,0.15)] transition-shadow duration-300">
                {pillar.icon}
              </div>

              {/* Step indicator */}
              <p className="text-[#00d4ff] text-xs font-medium tracking-widest uppercase mb-2">
                Step {String(i + 1).padStart(2, '0')}
              </p>

              <h3 className="font-heading font-semibold text-2xl text-white mb-3">
                {pillar.title}
              </h3>
              <p className="text-[#64748b] leading-relaxed">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
