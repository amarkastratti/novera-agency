'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Globe, Share2, Film, ArrowUpRight, Sparkles, Layers, Zap } from 'lucide-react';

const services = [
  {
    id: '01',
    icon: Globe,
    title: 'Web Development',
    subtitle: 'Custom Websites & Applications',
    description:
      'From stunning landing pages to complex web applications. React, Next.js, Vue — we speak fluent frontend and backend. Pixel-perfect, blazing fast, SEO-optimized.',
    features: ['Custom Design Systems', 'E-commerce Solutions', 'Web Applications', 'CMS Integration'],
    color: 'var(--color-gold)',
    gradient: 'from-[#c9a962] to-[#e0c98a]',
  },
  {
    id: '02',
    icon: Share2,
    title: 'Social Media',
    subtitle: 'Strategy & Content Creation',
    description:
      'Scroll-stopping content that converts. We craft social strategies, design templates, write copy, and create content calendars that keep your clients\' audiences engaged.',
    features: ['Content Strategy', 'Visual Design', 'Copy & Captions', 'Analytics Reports'],
    color: 'var(--color-coral)',
    gradient: 'from-[#e07a5f] to-[#f4a261]',
  },
  {
    id: '03',
    icon: Film,
    title: 'Video Editing',
    subtitle: 'Cinematic Post-Production',
    description:
      'Raw footage in, polished masterpieces out. Color grading, motion graphics, sound design — we transform videos into compelling visual stories that captivate.',
    features: ['Color Grading', 'Motion Graphics', 'Sound Design', 'Social Cuts'],
    color: 'var(--color-gold-light)',
    gradient: 'from-[#e0c98a] to-[#c9a962]',
  },
];

function ServiceCard({
  service,
  index,
  isActive,
  onHover,
}: {
  service: typeof services[0];
  index: number;
  isActive: boolean;
  onHover: (id: string | null) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });

  const Icon = service.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => onHover(service.id)}
      onMouseLeave={() => onHover(null)}
      className={`group relative p-8 lg:p-10 rounded-sm transition-all duration-700 cursor-pointer ${
        isActive
          ? 'bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10'
          : 'bg-white/[0.02] border border-white/5 hover:border-white/10'
      }`}
    >
      {/* Glow Effect */}
      <div
        className={`absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl -z-10`}
        style={{
          background: `radial-gradient(circle at center, ${service.color}20 0%, transparent 70%)`,
        }}
      />

      {/* Service Number */}
      <div className="absolute top-8 right-8 lg:top-10 lg:right-10">
        <span
          className="text-6xl lg:text-7xl font-[family-name:var(--font-display)] font-medium opacity-5 group-hover:opacity-10 transition-opacity duration-500"
          style={{ color: service.color }}
        >
          {service.id}
        </span>
      </div>

      {/* Icon */}
      <motion.div
        className={`inline-flex items-center justify-center w-14 h-14 rounded-sm bg-gradient-to-br ${service.gradient} mb-6`}
        whileHover={{ scale: 1.05, rotate: 5 }}
        transition={{ duration: 0.3 }}
      >
        <Icon size={24} className="text-[var(--color-obsidian)]" />
      </motion.div>

      {/* Title */}
      <h3 className="text-2xl lg:text-3xl font-[family-name:var(--font-display)] font-medium mb-2">
        {service.title}
      </h3>
      <p className="text-sm text-white/40 tracking-wide uppercase mb-4">
        {service.subtitle}
      </p>

      {/* Description */}
      <p className="text-white/60 leading-relaxed mb-8 font-[family-name:var(--font-body)]">
        {service.description}
      </p>

      {/* Features */}
      <div className="space-y-3 mb-8">
        {service.features.map((feature, i) => (
          <motion.div
            key={feature}
            initial={{ opacity: 0, x: -20 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.5, x: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className="flex items-center gap-3"
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: service.color }}
            />
            <span className="text-sm text-white/70">{feature}</span>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        className="flex items-center gap-2 text-sm font-medium tracking-wide uppercase"
        style={{ color: service.color }}
        whileHover={{ x: 5 }}
        transition={{ duration: 0.3 }}
      >
        <span>Learn More</span>
        <ArrowUpRight
          size={16}
          className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
        />
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  const [activeService, setActiveService] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-32 lg:py-40 bg-[var(--color-obsidian)] overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-[var(--color-gold)]/5 blur-[200px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-[var(--color-coral)]/5 blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <Sparkles size={20} className="text-[var(--color-gold)]" />
            <span className="text-[var(--color-gold)] text-sm font-medium tracking-[0.2em] uppercase">
              What We Do
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-display)] font-medium leading-tight mb-6"
          >
            Services That
            <br />
            <span className="text-gradient">Scale With You</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-white/50 leading-relaxed font-[family-name:var(--font-body)]"
          >
            Three core services. Unlimited possibilities. Everything your clients
            need, delivered with the quality they expect — under your brand.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              isActive={activeService === service.id}
              onHover={setActiveService}
            />
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 pt-12 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            { icon: Layers, value: '500+', label: 'Websites Launched' },
            { icon: Share2, value: '10M+', label: 'Social Impressions' },
            { icon: Film, value: '2,000+', label: 'Videos Edited' },
            { icon: Zap, value: '48hr', label: 'Avg. Turnaround' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
              className="flex items-start gap-4"
            >
              <div className="p-2 rounded-sm bg-white/5">
                <stat.icon size={20} className="text-[var(--color-gold)]" />
              </div>
              <div>
                <div className="text-2xl font-[family-name:var(--font-display)] font-medium">
                  {stat.value}
                </div>
                <div className="text-sm text-white/40">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
