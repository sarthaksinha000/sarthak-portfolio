'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const journey = [
  { name: 'Jammu & Kashmir', country: 'India', emoji: '🏔️', note: 'Origin' },
  { name: 'New Delhi', country: 'India', emoji: '🕌', note: 'Early years' },
  { name: 'Kathmandu', country: 'Nepal', emoji: '⛩️', note: 'Diplomatic post' },
  { name: 'Bangkok', country: 'Thailand', emoji: '🌴', note: 'Diplomatic post' },
  { name: 'Baku', country: 'Azerbaijan', emoji: '🔥', note: 'Diplomatic post' },
  { name: 'London', country: 'United Kingdom', emoji: '🌉', note: 'Current base', current: true },
]

const languages = [
  { name: 'English', level: 'Native · C2', pct: 100 },
  { name: 'Hindi', level: 'Native · C2', pct: 100 },
  { name: 'Spanish', level: 'Professional · B2', pct: 72 },
  { name: 'Thai', level: 'Conversational · B1', pct: 50 },
  { name: 'Russian', level: 'Beginner · A2', pct: 20 },
]

function LangBar({ lang, i }: { lang: typeof languages[0]; i: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <span className="font-jakarta text-sm font-semibold text-[#111111]">{lang.name}</span>
        <span className="font-jakarta text-xs text-[#9CA3AF]">{lang.level}</span>
      </div>
      <div className="h-1.5 rounded-full bg-[#F3F4F6] overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-[#111111]"
          initial={{ width: 0 }}
          animate={inView ? { width: `${lang.pct}%` } : {}}
          transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

export default function GlobalFootprint() {
  return (
    <section id="footprint" className="py-24 px-6 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-jakarta text-xs text-[#9CA3AF] uppercase tracking-[0.3em] mb-3">Diplomatic Heritage</p>
          <h2 className="font-syne font-black text-[#111111] text-3xl md:text-4xl">Global Footprint.</h2>
          <p className="font-jakarta text-sm text-[#6B7280] mt-3 max-w-lg leading-relaxed">
            Son of a former diplomat — embedded in international delegations worldwide from an early age across four continents.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Journey */}
          <div>
            <p className="font-jakarta text-xs text-[#9CA3AF] uppercase tracking-[0.25em] mb-6">Life Journey</p>
            <div className="relative pl-6">
              <div className="absolute left-2 top-2 bottom-2 w-[1px] bg-[#E5E7EB]" />
              {journey.map((city, i) => (
                <motion.div
                  key={city.name}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="relative mb-3 last:mb-0"
                >
                  {/* dot */}
                  <div className={`absolute -left-4 top-3.5 w-2 h-2 rounded-full border-2 border-white ${city.current ? 'bg-[#10B981]' : 'bg-[#D1D5DB]'}`} />

                  <div className="bg-white border border-[#E5E7EB] rounded-xl px-4 py-3 flex items-center justify-between hover:border-[#D1D5DB] transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{city.emoji}</span>
                      <div>
                        <p className="font-jakarta text-sm font-semibold text-[#111111]">{city.name}</p>
                        <p className="font-jakarta text-xs text-[#9CA3AF]">{city.country} · {city.note}</p>
                      </div>
                    </div>
                    {city.current && (
                      <span className="px-2 py-0.5 rounded-full font-jakarta text-[10px] font-bold text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/20">
                        Now
                      </span>
                    )}
                  </div>

                  {i < journey.length - 1 && (
                    <div className="flex ml-4 py-0.5">
                      <span className="text-[#D1D5DB] text-xs">↓</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <p className="font-jakarta text-xs text-[#9CA3AF] uppercase tracking-[0.25em] mb-6">Linguistic Proficiency</p>
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 flex flex-col gap-5">
              {languages.map((lang, i) => (
                <LangBar key={lang.name} lang={lang} i={i} />
              ))}
              <p className="font-jakarta text-xs text-[#9CA3AF] leading-relaxed pt-4 border-t border-[#F3F4F6]">
                Linguistic fluency developed through lived immersion across diplomatic postings in South Asia, Southeast Asia, and the Caucasus.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
