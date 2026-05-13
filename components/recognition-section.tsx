"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const awards = [
  { num: "01", title: "Awwwards Site of the Day", desc: "Excellence in web design", date: "JAN 2024" },
  { num: "02", title: "FWA of the Day", desc: "Innovation in digital", date: "FEB 2024" },
  { num: "03", title: "CSS Design Awards", desc: "UI/UX Excellence", date: "MAR 2024" },
  { num: "04", title: "Webby Awards Winner", desc: "Best Visual Design", date: "APR 2024" },
  { num: "05", title: "Red Dot Design Award", desc: "Digital Experience", date: "MAY 2024" },
]

export default function RecognitionSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="recognition-section" ref={ref} className="relative py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      {/* Orb is now managed globally by CinematicOrb component */}

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-16"
        >
          RECOGNITION
        </motion.h2>

        {/* Awards list */}
        <div className="space-y-0">
          {awards.map((award, index) => (
            <motion.div
              key={award.num}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="group grid grid-cols-12 gap-4 py-6 border-t border-white/10 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <span className="col-span-1 text-white/30 text-sm font-mono group-hover:text-white/50 transition-colors">
                {award.num}
              </span>
              <span className="col-span-4 md:col-span-5 text-lg md:text-xl font-medium group-hover:text-white transition-colors">
                {award.title}
              </span>
              <span className="col-span-4 md:col-span-4 text-white/50 text-sm md:text-base group-hover:text-white/70 transition-colors">
                {award.desc}
              </span>
              <span className="col-span-3 md:col-span-2 text-white/30 text-sm text-right font-mono group-hover:text-white/50 transition-colors">
                {award.date}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
