"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

export default function MinimalTextSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="minimal-text-section" ref={ref} className="relative py-32 md:py-48 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl lg:text-2xl text-white/60 leading-relaxed font-light"
        >
          We are a collective of designers, developers, and dreamers who transform 
          bold visions into extraordinary digital experiences. Every pixel tells a story. 
          Every interaction creates emotion.
        </motion.p>
      </div>
    </section>
  )
}
