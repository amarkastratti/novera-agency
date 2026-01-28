'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    content:
      "Novera has been an absolute game-changer for our agency. We went from turning down projects to actively seeking them out. The quality of their work is indistinguishable from what we'd produce in-house — maybe even better.",
    author: 'Sarah Chen',
    role: 'Creative Director',
    company: 'Elevate Digital',
    avatar: 'SC',
    rating: 5,
    color: '#c9a962',
  },
  {
    id: 2,
    content:
      "The video editing team is absolutely phenomenal. We've been able to offer video services to all our clients without hiring a single editor. Turnaround is fast, communication is seamless, and the results speak for themselves.",
    author: 'Marcus Williams',
    role: 'Founder',
    company: 'Spark Media Agency',
    avatar: 'MW',
    rating: 5,
    color: '#e07a5f',
  },
  {
    id: 3,
    content:
      "What sets Novera apart is their understanding of the white label model. They truly become invisible — our clients have no idea we're not doing everything in-house. That level of trust and discretion is invaluable.",
    author: 'Emily Rodriguez',
    role: 'Managing Partner',
    company: 'Catalyst Creative',
    avatar: 'ER',
    rating: 5,
    color: '#f4a261',
  },
  {
    id: 4,
    content:
      "We scaled from 5 to 50 clients in one year, and Novera was the backbone of that growth. Their web development team produces clean, modern code that we're proud to deliver. Simply outstanding.",
    author: 'David Park',
    role: 'CEO',
    company: 'Horizon Agency',
    avatar: 'DP',
    rating: 5,
    color: '#e0c98a',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const nextTestimonial = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-32 lg:py-40 bg-[var(--color-cream)] text-[var(--color-text-dark)] overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="testimonial-pattern"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="50" cy="50" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#testimonial-pattern)" />
        </svg>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-80 h-80 rounded-full bg-[var(--color-gold)]/10 blur-[100px]" />
      <div className="absolute bottom-20 right-20 w-64 h-64 rounded-full bg-[var(--color-coral)]/10 blur-[80px]" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[var(--color-gold)]" />
            <span className="text-[var(--color-coral)] text-sm font-medium tracking-[0.2em] uppercase">
              Client Stories
            </span>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[var(--color-gold)]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-display)] font-medium leading-tight"
          >
            Trusted by <span className="text-[var(--color-coral)]">150+</span>
            <br />
            Agencies Worldwide
          </motion.h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Quote Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute -top-8 left-0 lg:-left-12"
            >
              <Quote
                size={80}
                className="text-[var(--color-gold)]/20 fill-[var(--color-gold)]/10"
              />
            </motion.div>

            {/* Testimonial Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white rounded-sm p-8 lg:p-12 shadow-xl border border-[var(--color-sand)]/30"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.3 },
                  }}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className="fill-[var(--color-gold)] text-[var(--color-gold)]"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-xl lg:text-2xl font-[family-name:var(--font-display)] leading-relaxed text-[var(--color-text-dark)] mb-8">
                    &quot;{testimonials[activeIndex].content}&quot;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center text-white font-medium text-lg"
                      style={{
                        background: `linear-gradient(135deg, ${testimonials[activeIndex].color} 0%, ${testimonials[activeIndex].color}80 100%)`,
                      }}
                    >
                      {testimonials[activeIndex].avatar}
                    </div>
                    <div>
                      <p className="font-medium text-[var(--color-text-dark)]">
                        {testimonials[activeIndex].author}
                      </p>
                      <p className="text-sm text-[var(--color-text-muted)]">
                        {testimonials[activeIndex].role} at{' '}
                        {testimonials[activeIndex].company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > activeIndex ? 1 : -1);
                      setActiveIndex(index);
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? 'w-8 bg-[var(--color-gold)]'
                        : 'bg-[var(--color-sand)] hover:bg-[var(--color-warm-gray)]'
                    }`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex gap-2">
                <motion.button
                  onClick={prevTestimonial}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full border border-[var(--color-sand)] flex items-center justify-center text-[var(--color-text-muted)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors duration-300"
                >
                  <ChevronLeft size={20} />
                </motion.button>
                <motion.button
                  onClick={nextTestimonial}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full border border-[var(--color-sand)] flex items-center justify-center text-[var(--color-text-muted)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors duration-300"
                >
                  <ChevronRight size={20} />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Logos Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-24 pt-12 border-t border-[var(--color-sand)]"
        >
          <p className="text-center text-sm text-[var(--color-text-muted)] mb-8 tracking-wide uppercase">
            Empowering agencies across the globe
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-40">
            {['Elevate', 'Spark', 'Catalyst', 'Horizon', 'Apex', 'Summit'].map(
              (logo) => (
                <span
                  key={logo}
                  className="text-2xl font-[family-name:var(--font-display)] font-medium text-[var(--color-text-dark)]"
                >
                  {logo}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
