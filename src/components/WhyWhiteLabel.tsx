'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  Shield,
  TrendingUp,
  Clock,
  Users,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Expand Without Hiring',
    description:
      'Offer new services instantly. No recruitment costs, no training time, no overhead. Scale your capabilities on demand.',
  },
  {
    icon: Shield,
    title: '100% Confidential',
    description:
      'Your clients will never know we exist. Strict NDAs, secure workflows, and complete brand anonymity guaranteed.',
  },
  {
    icon: Clock,
    title: 'Faster Turnaround',
    description:
      'Our dedicated teams work around the clock. What takes others weeks, we deliver in days — without compromising quality.',
  },
  {
    icon: Users,
    title: 'Expert Teams',
    description:
      'Access specialists in design, development, video, and social media. Senior talent without the senior price tag.',
  },
];

const features = [
  'No minimum commitments',
  'Flexible pricing models',
  'White-glove onboarding',
  'Dedicated account manager',
  'Priority support channel',
  'Custom workflows available',
];

export default function WhyWhiteLabel() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative py-32 lg:py-40 bg-[var(--color-cream)] text-[var(--color-text-dark)] overflow-hidden"
    >
      {/* Background Pattern */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 opacity-[0.03]"
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid-pattern"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-[var(--color-gold)]/10 blur-[100px]" />
      <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full bg-[var(--color-coral)]/10 blur-[80px]" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-[1px] w-12 bg-gradient-to-r from-[var(--color-gold)] to-transparent" />
              <span className="text-[var(--color-coral)] text-sm font-medium tracking-[0.2em] uppercase">
                Why White Label
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-display)] font-medium leading-tight mb-6"
            >
              The Unfair Advantage{' '}
              <span className="text-[var(--color-coral)]">Your Agency</span> Deserves
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-[var(--color-text-muted)] leading-relaxed mb-10 font-[family-name:var(--font-body)]"
            >
              Stop turning down projects. Stop burning out your team. Partner with
              us and unlock unlimited capacity while maintaining the premium quality
              your clients expect.
            </motion.p>

            {/* Feature List */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 gap-4 mb-10"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.05, duration: 0.4 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={18}
                    className="text-[var(--color-gold)] flex-shrink-0"
                  />
                  <span className="text-sm text-[var(--color-text-dark)]">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-obsidian)] text-white font-medium tracking-wide uppercase text-sm hover:bg-[var(--color-charcoal)] transition-colors duration-300"
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Become a Partner</span>
              <ArrowRight size={18} />
            </motion.a>
          </div>

          {/* Right Content - Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -5, transition: { duration: 0.3 } }}
                  className="group p-6 lg:p-8 bg-white rounded-sm shadow-sm border border-[var(--color-sand)]/50 hover:shadow-lg hover:border-[var(--color-gold)]/30 transition-all duration-500"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-coral-light)] mb-5 group-hover:scale-110 transition-transform duration-500">
                    <Icon size={22} className="text-white" />
                  </div>

                  <h3 className="text-xl font-[family-name:var(--font-display)] font-medium mb-3">
                    {benefit.title}
                  </h3>

                  <p className="text-[var(--color-text-muted)] text-sm leading-relaxed font-[family-name:var(--font-body)]">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-24 pt-12 border-t border-[var(--color-sand)]"
        >
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-2xl md:text-3xl font-[family-name:var(--font-display)] font-medium italic text-[var(--color-text-dark)] leading-relaxed">
              &quot;We went from a 3-person agency to serving 40+ clients in 18 months.
              Novera made the impossible possible.&quot;
            </blockquote>
            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-coral)] flex items-center justify-center text-white font-medium">
                JM
              </div>
              <div className="text-left">
                <p className="font-medium text-[var(--color-text-dark)]">
                  James Mitchell
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Founder, Pixel Perfect Agency
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
