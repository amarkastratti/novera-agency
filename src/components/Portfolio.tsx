'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

const categories = ['All', 'Websites', 'Social Media', 'Video'];

const projects = [
  {
    id: 1,
    title: 'Luxe Living Interiors',
    category: 'Websites',
    description: 'High-end interior design studio website with 3D room visualizer',
    image: 'linear-gradient(135deg, #2a2a35 0%, #1a1a22 100%)',
    tags: ['Next.js', 'Three.js', 'Framer Motion'],
    color: '#c9a962',
  },
  {
    id: 2,
    title: 'TechStart Accelerator',
    category: 'Social Media',
    description: 'Complete social media rebrand for a venture capital firm',
    image: 'linear-gradient(135deg, #1e3a5f 0%, #0d1b2a 100%)',
    tags: ['Brand Strategy', 'Content', 'Templates'],
    color: '#e07a5f',
  },
  {
    id: 3,
    title: 'Momentum Fitness',
    category: 'Video',
    description: 'Cinematic brand film and social cuts for fitness brand launch',
    image: 'linear-gradient(135deg, #3d3d4a 0%, #1e1e26 100%)',
    tags: ['Video Production', 'Motion Graphics', 'Color Grading'],
    color: '#f4a261',
  },
  {
    id: 4,
    title: 'Nova SaaS Platform',
    category: 'Websites',
    description: 'Full-stack web application with dashboard and analytics',
    image: 'linear-gradient(135deg, #2d1b4e 0%, #1a0f2e 100%)',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    color: '#c9a962',
  },
  {
    id: 5,
    title: 'Artisan Coffee Co.',
    category: 'Social Media',
    description: 'Instagram content strategy and visual design system',
    image: 'linear-gradient(135deg, #4a3728 0%, #2d1f16 100%)',
    tags: ['Photography', 'Copywriting', 'Reels'],
    color: '#e0c98a',
  },
  {
    id: 6,
    title: 'Future Finance',
    category: 'Video',
    description: 'Explainer video series for fintech startup',
    image: 'linear-gradient(135deg, #1a3d3d 0%, #0d2121 100%)',
    tags: ['Animation', '2D Motion', 'Voice Over'],
    color: '#e07a5f',
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: typeof projects[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-5">
        {/* Placeholder Background */}
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{ background: project.image }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-[var(--color-obsidian)]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            className="w-14 h-14 rounded-full bg-white flex items-center justify-center"
          >
            <ExternalLink size={22} className="text-[var(--color-obsidian)]" />
          </motion.div>
        </div>

        {/* Category Tag */}
        <div className="absolute top-4 left-4">
          <span
            className="px-3 py-1 text-xs font-medium tracking-wide uppercase rounded-sm"
            style={{
              background: `${project.color}20`,
              color: project.color,
              border: `1px solid ${project.color}40`,
            }}
          >
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-[family-name:var(--font-display)] font-medium group-hover:text-[var(--color-gold)] transition-colors duration-300">
            {project.title}
          </h3>
          <ArrowUpRight
            size={20}
            className="flex-shrink-0 text-white/30 group-hover:text-[var(--color-gold)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
          />
        </div>

        <p className="text-white/50 text-sm leading-relaxed font-[family-name:var(--font-body)]">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs text-white/40 bg-white/5 rounded-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-32 lg:py-40 bg-[var(--color-charcoal)] overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full bg-[var(--color-gold)]/3 blur-[200px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-[var(--color-coral)]/3 blur-[180px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-[1px] w-12 bg-gradient-to-r from-[var(--color-gold)] to-transparent" />
              <span className="text-[var(--color-gold)] text-sm font-medium tracking-[0.2em] uppercase">
                Selected Work
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-display)] font-medium leading-tight mb-6"
            >
              Work That Speaks
              <br />
              <span className="text-gradient">For Itself</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-white/50 leading-relaxed font-[family-name:var(--font-body)]"
            >
              A glimpse of what we&apos;ve created for agencies like yours. Every
              project delivered under their brand, never ours.
            </motion.p>
          </div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 text-sm font-medium tracking-wide uppercase transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[var(--color-gold)] text-[var(--color-obsidian)]'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <motion.button
            className="group inline-flex items-center gap-3 px-8 py-4 border border-white/20 text-white font-medium tracking-wide uppercase text-sm hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>View Full Portfolio</span>
            <ArrowUpRight
              size={18}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
