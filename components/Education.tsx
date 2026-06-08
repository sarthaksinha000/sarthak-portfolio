'use client'

import { motion } from 'framer-motion'

const degrees = [
  {
    institution: 'Brunel University London',
    degree: 'MSc Business Intelligence and Digital Marketing',
    period: 'Sep 2025 – Jul 2026',
    extras: ['Brunel Impact Challenge', 'Brunel Plus Award', 'London Venture Crawl'],
    initial: 'B',
  },
  {
    institution: 'University of Greenwich',
    degree: 'BBA (Honours) — First Class',
    period: 'Sep 2020 – Apr 2023',
    grade: 'First Class Honours',
    initial: 'G',
  },
]

const certs = [
  { title: 'Operations Management Professional', issuer: 'Jack Welch Management Institute', year: '2026', icon: '🏆' },
  { title: 'Digital & Data-Driven Marketing', issuer: 'IDM', year: '2024', icon: '📈' },
  { title: 'Data Analytics Job Simulation', issuer: 'Quantium', year: '2024', icon: '🔬' },
  { title: 'SQL for Data Analysis', issuer: 'Professional Certification', year: '2023', icon: '🗄️' },
  { title: 'On-Premise Sales Virtual Experience', issuer: 'Virtual Certification', year: '2023', icon: '💼' },
]

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-jakarta text-xs text-[#9CA3AF] uppercase tracking-[0.3em] mb-3">Academic Background</p>
          <h2 className="font-syne font-black text-[#111111] text-3xl md:text-4xl">Education & Credentials.</h2>
        </motion.div>

        {/* Degrees */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {degrees.map((d, i) => (
            <motion.div
              key={d.institution}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className="bg-white border border-[#E5E7EB] rounded-2xl p-6 flex gap-4 hover:border-[#D1D5DB] hover:shadow-sm transition-all duration-300"
            >
              {/* Logo */}
              <div className="w-12 h-12 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] flex items-center justify-center font-syne font-black text-lg text-[#111111] flex-shrink-0">
                {d.initial}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap mb-1">
                  <p className="font-jakarta text-xs text-[#9CA3AF]">{d.period}</p>
                  {d.grade && (
                    <span className="px-2.5 py-0.5 rounded-full font-jakarta text-[10px] font-bold text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/20">
                      ⭐ {d.grade}
                    </span>
                  )}
                </div>
                <h3 className="font-syne font-bold text-[#111111] text-base leading-snug mb-1">{d.degree}</h3>
                <p className="font-jakarta text-sm text-[#6B7280] mb-3">{d.institution}</p>
                {d.extras && (
                  <div className="flex flex-wrap gap-1.5">
                    {d.extras.map((e) => (
                      <span key={e} className="px-2.5 py-1 rounded-full font-jakarta text-xs text-[#6B7280] border border-[#E5E7EB] bg-[#F9FAFB]">
                        {e}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certs */}
        <p className="font-jakarta text-xs text-[#9CA3AF] uppercase tracking-[0.3em] mb-5">Certifications</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {certs.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ y: -2 }}
              className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex flex-col gap-2 hover:border-[#D1D5DB] hover:shadow-sm transition-all duration-300"
            >
              <span className="text-xl">{c.icon}</span>
              <p className="font-jakarta text-xs font-semibold text-[#111111] leading-snug">{c.title}</p>
              <p className="font-jakarta text-xs text-[#9CA3AF]">{c.issuer}</p>
              <p className="font-jakarta text-xs font-bold text-[#10B981]">{c.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
