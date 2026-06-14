'use client'

import { motion } from 'framer-motion'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionReveal } from '@/components/ui/SectionReveal'
import { Label } from '@/components/ui/AnimatedText'

export function Vision() {
  return (
    <section id="vision" className="relative py-24 lg:py-32 px-6 section-bg-cyan">
      {/* Section glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(0,212,255,0.07),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div>
            <SectionReveal delay={0}>
              <Label className="mb-6">Our Vision</Label>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-white mb-6">
                Inspiring a{' '}
                <span className="gradient-text">generation</span>
                {' '}of focused minds.
              </h2>
            </SectionReveal>

            <SectionReveal delay={0.2}>
              <p className="text-[#94a3b8] text-lg leading-relaxed">
                We believe that every young person carries the potential to reshape the world —
                one focused idea at a time. Linear Minds exists to channel that energy into
                real, tangible solutions that matter.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.3}>
              <blockquote className="mt-8 pl-4 border-l-2 border-[rgba(0,212,255,0.4)]">
                <p className="text-white text-lg font-heading font-medium italic leading-relaxed">
                  &ldquo;Inspiring a generation of young minds to pursue their goals with a
                  relentless, laser-focused mindset.&rdquo;
                </p>
              </blockquote>
            </SectionReveal>
          </div>

          {/* Right: Stat cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '100%', label: 'Youth-Led', color: '#00d4ff' },
              { value: '∞', label: 'Problems to Solve', color: '#8b5cf6' },
              { value: 'Simple', label: 'Always the Goal', color: '#8b5cf6' },
              { value: 'Now', label: 'We Start Today', color: '#00d4ff' },
            ].map((stat, i) => (
              <GlassCard key={i} delay={0.2 + i * 0.1} glow={i % 2 === 0 ? 'cyan' : 'purple'} padding="md">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: 'backOut' }}
                >
                  <p
                    className="font-heading font-bold text-3xl md:text-4xl mb-1"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-[#64748b] text-sm">{stat.label}</p>
                </motion.div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
