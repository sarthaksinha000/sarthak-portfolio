'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView, animate } from 'framer-motion'

const metrics = [
  {
    value: 40, prefix: '+', suffix: '%',
    label: 'Decision Speed',
    sub: 'Cross-functional Velocity',
    description: 'Delivered structured weekly reporting frameworks tracking 6+ KPIs to accelerate cross-functional decision-making at Rante.',
    accent: '#10B981',
  },
  {
    value: 30, prefix: '+', suffix: '%',
    label: 'Portfolio Growth',
    sub: 'International Markets',
    description: 'Expanded international institutional portfolios via targeted multilingual cold outreach across 5+ cross-border markets.',
    accent: '#10B981',
  },
  {
    value: 60, prefix: '', suffix: '+',
    label: 'Venues / 7 Cities',
    sub: 'Global Hospitality Network',
    description: 'Co-founded and scaled the NOX PRIVÉ luxury hospitality ecosystem across London, Paris, Milan, and beyond.',
    accent: '#111111',
  },
  {
    value: 20, prefix: '+', suffix: '%',
    label: 'Pipeline Growth',
    sub: 'B2B Lead Generation',
    description: 'Boosted qualified B2B lead generation through strategic CRM automation and targeted C-suite outreach.',
    accent: '#111111',
  },
]

function CountUp({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView || !ref.current) return
    const node = ref.current
    const ctrl = animate(0, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => { node.textContent = prefix + Math.round(v) + suffix },
    })
    return () => ctrl.stop()
  }, [inView, value, prefix, suffix])

  return <span ref={ref} className="tabular-nums">{prefix}0{suffix}</span>
}

export default function Metrics() {
  return (
    <section id="metrics" className="py-24 px-6 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-jakarta text-xs text-[#9CA3AF] uppercase tracking-[0.3em] mb-3">Impact Metrics</p>
          <h2 className="font-syne font-black text-[#111111] text-3xl md:text-4xl">
            Measurable Results.
          </h2>
        </motion.div>

        {/* Grid — clean equal 4-col, no spanning */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className="bg-white border border-[#E5E7EB] rounded-2xl p-6 flex flex-col gap-3 hover:border-[#D1D5DB] hover:shadow-sm transition-all duration-300"
            >
              {/* Number */}
              <div
                className="font-syne font-black text-5xl leading-none"
                style={{ color: m.accent }}
              >
                <CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} />
              </div>

              {/* Label */}
              <div>
                <p className="font-syne font-bold text-[#111111] text-base">{m.label}</p>
                <p className="font-jakarta text-xs text-[#9CA3AF] uppercase tracking-wider mt-0.5">{m.sub}</p>
              </div>

              {/* Description */}
              <p className="font-jakarta text-xs text-[#6B7280] leading-relaxed">{m.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
