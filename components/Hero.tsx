'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } })
export default function Hero() {
  return (
    <section className="min-h-screen bg-[#FAFAFA] flex flex-col justify-center pt-20 pb-16 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-12">
          <div className="flex-1 min-w-0">
            <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E5E7EB] bg-white mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              <span className="font-jakarta text-xs text-[#6B7280] tracking-widest uppercase">Open to opportunities · Sep 2026</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="font-syne font-black text-[#111111] leading-[0.95] mb-4" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)' }}>
              SARTHAK<br />SINHA
            </motion.h1>
            <motion.p {...fadeUp(0.45)} className="font-jakarta text-[#9CA3AF] text-sm md:text-base mb-8 tracking-wide">Tech-Driven Strategy · International Adaptability · Commercial Execution</motion.p>
            <motion.div {...fadeUp(0.5)} className="w-12 h-[2px] bg-[#10B981] mb-8" />
            <motion.p {...fadeUp(0.6)} className="font-jakarta text-[#374151] text-sm md:text-base leading-relaxed mb-10 max-w-lg">
              Son of a former diplomat, entrepreneur, and MSc Business Intelligence candidate with a First-Class academic foundation. Having lived across India, Nepal, Thailand, and Azerbaijan, I blend a unique global perspective with analytical precision. Co-Founder of <strong className="text-[#111111]">NOX PRIVÉ</strong>, Founder of <strong className="text-[#111111]">SARKAY HOLDINGS LTD</strong>, and creator of the <strong className="text-[#111111]">Side Qu3st</strong> podcast.
            </motion.p>
            <motion.div {...fadeUp(0.75)} className="flex flex-wrap gap-3 mb-12">
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white font-jakarta font-semibold text-sm rounded-lg hover:bg-[#333] transition-colors">Let's Connect →</a>
              <a href="/Sarthak_Sinha_CV.pdf" download="Sarthak_Sinha_CV.pdf" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#111111] font-jakarta font-semibold text-sm rounded-lg border border-[#E5E7EB] hover:border-[#111111] transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Download CV
              </a>
              <a href="https://linkedin.com/in/sarthak-sinha-30a2b71ba" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#111111] font-jakarta font-semibold text-sm rounded-lg border border-[#E5E7EB] hover:border-[#111111] transition-colors">LinkedIn</a>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.9 }} className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#E5E7EB]">
              {[{value:'6',label:'Cities Lived'},{value:'5',label:'Languages'},{value:'2',label:'Ventures Founded'},{value:'4+',label:'Years Experience'}].map((s) => (
                <div key={s.label}><div className="font-syne font-black text-2xl text-[#111111] mb-1">{s.value}</div><div className="font-jakarta text-xs text-[#9CA3AF] uppercase tracking-widest">{s.label}</div></div>
              ))}
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.3 }} className="flex-shrink-0 flex justify-center md:justify-end">
            <div className="relative">
              <div className="w-60 h-72 md:w-72 md:h-[22rem] rounded-3xl overflow-hidden border border-[#E5E7EB] bg-[#F3F4F6]">
                <Image src="/profile.jpg" alt="Sarthak Sinha" width={320} height={420} className="w-full h-full object-cover object-top" priority />
              </div>
              <motion.div animate={{ y: [0,-5,0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} className="absolute -bottom-3 -left-4 bg-white border border-[#E5E7EB] rounded-xl px-4 py-2.5 shadow-sm whitespace-nowrap">
                <p className="font-syne font-bold text-xs text-[#111111]">NOX PRIVÉ</p>
                <p className="font-jakarta text-[10px] text-[#9CA3AF]">Co-Founder</p>
              </motion.div>
              <motion.div animate={{ y: [0,5,0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }} className="absolute -top-3 -right-4 bg-white border border-[#E5E7EB] rounded-xl px-4 py-2.5 shadow-sm whitespace-nowrap">
                <p className="font-syne font-bold text-xs text-[#10B981]">MSc BI</p>
                <p className="font-jakarta text-[10px] text-[#9CA3AF]">Brunel University</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
