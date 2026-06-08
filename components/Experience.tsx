'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const experiences = [
  {
    id: 1,
    title: 'Co-Founder & Experiential Design Lead',
    company: 'NOX PRIVÉ',
    location: 'International',
    period: '2025 – Present',
    color: '#10B981',
    bullets: [
      'Co-founded an exclusive international lifestyle collective and luxury events network operating across 7 global cities with 60+ partner venues and 29 restaurant partners.',
      'Lead the visual and experiential identity, directing the design language, product touchpoints, and member concierge portals.',
    ],
    tags: ['Luxury Hospitality', 'Brand Strategy', 'Product Design'],
  },
  {
    id: 2,
    title: 'Director',
    company: 'SARKAY HOLDINGS LTD',
    location: 'London, UK',
    period: 'Jan 2024 – Sep 2025',
    color: '#111111',
    bullets: [
      'Established a software publishing company focused on developing customer-centric applications addressing real-world challenges.',
      'Managed operations, branding, market positioning, and the full software development lifecycle.',
    ],
    tags: ['Software Publishing', 'Operations', 'SDLC'],
  },
  {
    id: 3,
    title: 'Project & Investment Coordinator',
    company: 'Rante',
    location: 'London, UK',
    period: 'Aug 2022 – Aug 2025',
    color: '#6366F1',
    bullets: [
      'Led intricate project plans and cross-functional teams spanning engineering, commercial, and investor divisions.',
      'Reduced project costs by 10% through strategic scoping and comparative financial modeling of external contractors.',
    ],
    tags: ['Project Management', 'Financial Modeling', 'Investor Relations'],
  },
  {
    id: 4,
    title: 'Marketing Executive',
    company: 'Cirque le Soir',
    location: 'London, UK',
    period: 'Feb 2024 – Present',
    color: '#F59E0B',
    bullets: [
      'Promoted and marketed exclusive premium nightlife events featuring global artists including Burna Boy, Don Toliver, and Chris Brown.',
      'Deployed targeted social media, influencer partnerships, and direct outreach campaigns, consistently driving 60–100+ attendees per event.',
    ],
    tags: ['Event Marketing', 'Influencer Campaigns', 'Social Media'],
  },
  {
    id: 5,
    title: 'Sales & Marketing Executive',
    company: 'Emerald Staffing & Luxury Services',
    location: 'London, UK',
    period: 'Jan 2024 – May 2024',
    color: '#6B7280',
    bullets: [
      'Successfully drove B2B sales providing clients with financial and business analytical services, acquiring 15+ clients in under 6 months.',
    ],
    tags: ['B2B Sales', 'Business Analytics', 'Client Acquisition'],
  },
  {
    id: 6,
    title: 'Food & Beverage Service Expert',
    company: 'London Marriott Hotel County Hall',
    location: 'London, UK',
    period: 'May 2024 – Present',
    color: '#6B7280',
    bullets: [
      'Consistently applied consultative selling and data-driven analysis of seasonal trends to upsell luxury packages to premium corporate and VIP clients.',
    ],
    tags: ['Consultative Selling', 'VIP Service', 'Luxury Hospitality'],
  },
]

export default function Experience() {
  const [open, setOpen] = useState<number | null>(1)

  return (
    <section id="experience" className="py-24 px-6 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-jakarta text-xs text-[#9CA3AF] uppercase tracking-[0.3em] mb-3">Career Journey</p>
          <h2 className="font-syne font-black text-[#111111] text-3xl md:text-4xl">Experience.</h2>
        </motion.div>

        {/* Accordion list */}
        <div className="flex flex-col divide-y divide-[#F3F4F6]">
          {experiences.map((exp, i) => {
            const isOpen = open === exp.id
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                {/* Row header */}
                <button
                  className="w-full text-left py-5 flex items-start justify-between gap-4 group"
                  onClick={() => setOpen(isOpen ? null : exp.id)}
                >
                  <div className="flex items-start gap-4">
                    {/* Color dot */}
                    <div
                      className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: exp.color }}
                    />
                    <div>
                      <p className="font-syne font-bold text-[#111111] text-lg leading-snug">{exp.title}</p>
                      <p className="font-jakarta text-sm text-[#6B7280] mt-0.5">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0 mt-1">
                    <span className="hidden md:block font-jakarta text-xs text-[#9CA3AF]">{exp.period}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-[#9CA3AF] text-sm"
                    >
                      ↓
                    </motion.span>
                  </div>
                </button>

                {/* Expandable */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-6 pb-6">
                        <p className="font-jakarta text-xs text-[#9CA3AF] mb-4 md:hidden">{exp.period}</p>
                        <ul className="flex flex-col gap-2.5 mb-4">
                          {exp.bullets.map((b, j) => (
                            <li key={j} className="flex gap-3">
                              <span className="mt-[0.45rem] w-1 h-1 rounded-full bg-[#D1D5DB] flex-shrink-0" />
                              <p className="font-jakarta text-sm text-[#374151] leading-relaxed">{b}</p>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {exp.tags.map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full font-jakarta text-xs text-[#6B7280] border border-[#E5E7EB] bg-white">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
