'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'

const projects = [
  {
    id: 1,
    title: 'FX & Market Analytics Dashboard',
    subtitle: 'Financial Intelligence',
    description: 'End-to-end dashboard integrating multi-channel financial datasets and automated Python anomaly-detection rules to surface live commercial insights.',
    tags: ['Power BI', 'Python'],
    icon: '📊',
    wide: true,
  },
  {
    id: 2,
    title: 'Automated Pipeline & Document Parser',
    subtitle: 'Infrastructure Engineering',
    description: 'Automated data tracking pipeline with custom parsing logic to extract structured data from unstructured documents, eliminating manual overhead.',
    tags: ['Python', 'GCP', 'OAuth 2.0'],
    icon: '⚙️',
    wide: false,
  },
  {
    id: 3,
    title: 'Piss Finder',
    subtitle: 'Open-Data Web App',
    description: 'Maps 14,000+ UK public toilets using open data with real-time user-location filtering based on accessibility parameters (Free, Accessible, Radar Key).',
    tags: ['Next.js', 'Geolocation API', 'Open Data'],
    icon: '🗺️',
    wide: false,
  },
  {
    id: 4,
    title: 'Side Qu3st Podcast',
    subtitle: 'Media Production',
    description: 'Creator and host of a cross-cultural interview show exploring unique stories and global perspectives.',
    tags: ['Media Production', 'Branding'],
    icon: '🎙️',
    wide: false,
  },
  {
    id: 5,
    title: 'Kitchen Club App',
    subtitle: 'Community Tech',
    description: 'Community-focused mobile app to help users discover new flavors, share recipes, and connect culinary enthusiasts globally.',
    tags: ['Product Design', 'Mobile UX'],
    icon: '🍳',
    wide: false,
  },
]

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 200, damping: 30 })
  const rotY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), { stiffness: 200, damping: 30 })

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-jakarta text-xs text-[#9CA3AF] uppercase tracking-[0.3em] mb-3">Digital Ventures</p>
          <h2 className="font-syne font-black text-[#111111] text-3xl md:text-4xl">Built & Launched.</h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={p.wide ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <TiltCard>
                <div className="group bg-white border border-[#E5E7EB] rounded-2xl p-6 flex flex-col gap-4 h-full hover:border-[#D1D5DB] hover:shadow-md transition-all duration-300">
                  {/* Icon + subtitle */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{p.icon}</span>
                    <span className="font-jakarta text-[10px] text-[#9CA3AF] uppercase tracking-widest">{p.subtitle}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-syne font-bold text-[#111111] text-lg leading-snug">{p.title}</h3>

                  {/* Description */}
                  <p className="font-jakarta text-sm text-[#6B7280] leading-relaxed flex-1">{p.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F3F4F6]">
                    {p.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-full font-jakarta text-xs text-[#6B7280] bg-[#F9FAFB] border border-[#E5E7EB]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
