'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  MessageSquare,
  FileText,
  Palette,
  Rocket,
  ArrowRight,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Discovery Call',
    description:
      'We learn about your agency, your clients, and your workflow. No pressure, just a conversation about how we can help you grow.',
    duration: '30 min',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Project Briefing',
    description:
      'Share client requirements your way — brief, detailed deck, or quick voice note. We adapt to your process, not the other way around.',
    duration: '24 hrs',
  },
  {
    number: '03',
    icon: Palette,
    title: 'We Create Magic',
    description:
      'Our team gets to work. You\'ll receive progress updates and can request revisions. We don\'t stop until it\'s perfect.',
    duration: '2-5 days',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Deliver & Impress',
    description:
      'Receive polished, client-ready deliverables. Present them as your own. Collect praise and payments. Repeat.',
    duration: 'On time',
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lineProgress = useTransform(scrollYProgress, [0.2, 0.8], ['0%', '100%']);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-32 lg:py-40 bg-[var(--color-obsidian)] overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Gradient Orbs */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-[var(--color-gold)]/5 blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[var(--color-coral)]/5 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[var(--color-gold)]" />
            <span className="text-[var(--color-gold)] text-sm font-medium tracking-[0.2em] uppercase">
              How It Works
            </span>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[var(--color-gold)]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-display)] font-medium leading-tight mb-6"
          >
            Seamless Process,{' '}
            <span className="text-gradient">Stunning Results</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-white/50 leading-relaxed font-[family-name:var(--font-body)]"
          >
            Four simple steps from brief to brilliance. We&apos;ve refined our process
            over thousands of projects to be as smooth and painless as possible.
          </motion.p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2">
            <div className="absolute inset-0 bg-white/5" />
            <motion.div
              style={{ width: lineProgress }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-coral)]"
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + index * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative group"
                >
                  {/* Step Number Background */}
                  <div className="absolute -top-4 -left-4 text-8xl font-[family-name:var(--font-display)] font-bold text-white/[0.02] select-none">
                    {step.number}
                  </div>

                  {/* Icon Circle */}
                  <div className="relative z-10 mb-6 flex justify-center lg:justify-start">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <div className="w-20 h-20 rounded-full bg-[var(--color-charcoal)] border border-white/10 flex items-center justify-center group-hover:border-[var(--color-gold)]/50 transition-colors duration-500">
                        <Icon
                          size={28}
                          className="text-[var(--color-gold)] group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      {/* Pulse Effect */}
                      <div className="absolute inset-0 rounded-full bg-[var(--color-gold)]/20 animate-ping opacity-0 group-hover:opacity-100" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="text-center lg:text-left">
                    <div className="flex items-center justify-center lg:justify-start gap-3 mb-3">
                      <span className="text-[var(--color-gold)] text-sm font-medium">
                        {step.number}
                      </span>
                      <span className="text-white/30">—</span>
                      <span className="text-white/40 text-sm">{step.duration}</span>
                    </div>

                    <h3 className="text-xl font-[family-name:var(--font-display)] font-medium mb-3">
                      {step.title}
                    </h3>

                    <p className="text-white/50 text-sm leading-relaxed font-[family-name:var(--font-body)]">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow - Desktop Only */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 -right-3 z-20">
                      <ArrowRight
                        size={20}
                        className="text-white/20 group-hover:text-[var(--color-gold)] transition-colors duration-300"
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-white/40 mb-6 font-[family-name:var(--font-body)]">
            Ready to experience the difference?
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-coral-light)] text-[var(--color-obsidian)] font-medium tracking-wide uppercase text-sm"
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Start Your First Project</span>
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
