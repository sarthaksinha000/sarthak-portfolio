'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#111111] text-white">
      <div className="max-w-6xl mx-auto px-6 py-20">

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-jakarta text-xs text-white/40 uppercase tracking-[0.3em] mb-4">Get in Touch</p>
          <h2
            className="font-syne font-black leading-none mb-4"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            Let's Network.
          </h2>
          <p className="font-jakarta text-white/50 text-base max-w-lg leading-relaxed">
            Open to discuss innovative ventures, Business Intelligence ecosystem designs, or collaborative placement opportunities starting September 2026.
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="flex flex-wrap gap-3 mb-16"
        >
          <a
            href="mailto:sarthak.sinha000@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#10B981] text-white font-jakarta font-semibold text-sm rounded-lg hover:bg-[#059669] transition-colors"
          >
            Send an Email →
          </a>
          <a
            href="https://linkedin.com/in/sarthak-sinha-30a2b71ba"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white/70 font-jakarta font-semibold text-sm rounded-lg hover:border-white/50 hover:text-white transition-all"
          >
            Connect on LinkedIn
          </a>
          <a
            href="https://www.instagram.com/sarboy_16/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white/70 font-jakarta font-semibold text-sm rounded-lg hover:border-white/50 hover:text-white transition-all"
          >
            Instagram
          </a>
        </motion.div>

        {/* Contact details */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-6 pb-12 border-b border-white/10 font-jakarta text-sm text-white/40"
        >
          <span className="flex items-center gap-2">
            <span className="text-[#10B981]">📍</span> London, UK
          </span>
          <a href="mailto:sarthak.sinha000@gmail.com" className="hover:text-white/70 transition-colors">
            sarthak.sinha000@gmail.com
          </a>
          <a href="tel:+447391074212" className="hover:text-white/70 transition-colors">
            +44 7391 074212
          </a>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-between pt-8 gap-4 flex-wrap"
        >
          <span className="font-syne font-black text-white/70 text-lg">
            SS<span className="text-[#10B981]">.</span>
          </span>
          <p className="font-jakarta text-xs text-white/25">© 2025 Sarthak Sinha</p>
        </motion.div>
      </div>
    </footer>
  )
}
