"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const brands = [
  "Slack", "Webflow", "Jasper", "Bella", "Figma",
  "Stripe", "Notion", "Linear", "Framer", "Vercel"
]

export default function TrustedBySection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="trusted-by-section" ref={ref} className="relative py-32 md:py-40 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-12">
          {/* Left side - Heading (40%) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[40%] flex-shrink-0"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
              TRUSTED BY
              <br />
              <span className="text-white/40">LEADERS</span>
            </h2>
          </motion.div>

          {/* Right side - Brand Grid (60%) */}
          <div className="w-full lg:w-[60%]">
            <div className="grid grid-cols-5 gap-0 max-w-md lg:ml-auto">
              {brands.map((brand, index) => (
                <BrandBox key={brand} name={brand} index={index} isInView={isInView} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BrandBox({ name, index, isInView }: { name: string; index: number; isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1]
      }}
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 0 30px rgba(255,255,255,0.1)"
      }}
      className="relative group aspect-square border border-white/10 bg-black flex items-center justify-center cursor-pointer transition-all duration-300 hover:border-white/30 hover:bg-white/5"
    >
      {/* Corner plus signs */}
      <span className="absolute top-1 left-1 text-[6px] text-white/20 group-hover:text-white/40 transition-colors">+</span>
      <span className="absolute top-1 right-1 text-[6px] text-white/20 group-hover:text-white/40 transition-colors">+</span>
      <span className="absolute bottom-1 left-1 text-[6px] text-white/20 group-hover:text-white/40 transition-colors">+</span>
      <span className="absolute bottom-1 right-1 text-[6px] text-white/20 group-hover:text-white/40 transition-colors">+</span>
      
      {/* Brand name */}
      <span className="text-[8px] md:text-[10px] font-medium text-white/60 group-hover:text-white transition-colors tracking-wider">
        {name}
      </span>
      
      {/* Hover glow effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: "radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%)"
        }}
      />
    </motion.div>
  )
}
