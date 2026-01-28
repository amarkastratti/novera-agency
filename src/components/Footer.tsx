'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Linkedin,
  Twitter,
  Instagram,
  Dribbble,
} from 'lucide-react';

const footerLinks = {
  services: [
    { name: 'Web Development', href: '#services' },
    { name: 'Social Media', href: '#services' },
    { name: 'Video Editing', href: '#services' },
    { name: 'Brand Design', href: '#services' },
  ],
  company: [
    { name: 'About Us', href: '#' },
    { name: 'Our Process', href: '#process' },
    { name: 'Case Studies', href: '#work' },
    { name: 'Careers', href: '#' },
  ],
  resources: [
    { name: 'Partner Portal', href: '#' },
    { name: 'White Label Guide', href: '#' },
    { name: 'Pricing', href: '#' },
    { name: 'FAQs', href: '#' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'NDA Template', href: '#' },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Dribbble, href: '#', label: 'Dribbble' },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, margin: '-50px' });

  return (
    <footer
      ref={footerRef}
      className="relative bg-[var(--color-charcoal)] pt-24 pb-8"
    >
      {/* Top Border Gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-coral)] rounded-sm rotate-45" />
                <span className="absolute inset-0 flex items-center justify-center text-[var(--color-obsidian)] font-bold text-lg font-[family-name:var(--font-display)]">
                  N
                </span>
              </div>
              <span className="text-xl font-medium tracking-tight font-[family-name:var(--font-display)]">
                Novera
              </span>
            </div>

            <p className="text-white/50 mb-6 leading-relaxed max-w-sm font-[family-name:var(--font-body)]">
              The invisible force behind agencies worldwide. Premium digital services,
              delivered under your brand.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="mailto:hello@novera.agency"
                className="flex items-center gap-3 text-white/60 hover:text-[var(--color-gold)] transition-colors duration-300"
              >
                <Mail size={18} />
                <span>hello@novera.agency</span>
              </a>
              <div className="flex items-center gap-3 text-white/60">
                <MapPin size={18} />
                <span>Remote-first, Global Team</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-8">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-[var(--color-gold)] hover:border-[var(--color-gold)] hover:text-[var(--color-obsidian)] transition-all duration-300"
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
              >
                <h4 className="text-sm font-medium uppercase tracking-wider text-white/80 mb-5">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-white/50 hover:text-white transition-colors duration-300 font-[family-name:var(--font-body)]"
                      >
                        <span>{link.name}</span>
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 -translate-y-1 translate-x-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-sm text-white/30 font-[family-name:var(--font-body)]">
            &copy; {new Date().getFullYear()} Novera Agency. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors duration-300">
              Privacy
            </a>
            <a href="#" className="hover:text-white/60 transition-colors duration-300">
              Terms
            </a>
            <a href="#" className="hover:text-white/60 transition-colors duration-300">
              Cookies
            </a>
          </div>
        </motion.div>

        {/* Large Decorative Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 overflow-hidden"
        >
          <div className="text-[8vw] font-[family-name:var(--font-display)] font-medium text-white/[0.02] leading-none tracking-tight select-none">
            NOVERA AGENCY
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
