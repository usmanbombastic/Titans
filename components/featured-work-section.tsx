"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import MagneticButton from "./magnetic-button"

const rightColumnCards = ["Slack", "Webflow", "Jasper", "Bella"]
const leftColumnCards = ["Notion", "Stripe", "Framer", "Linear", "Vercel"]

export default function FeaturedWorkSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="featured-work-section" ref={ref} className="relative py-32 md:py-40 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left side - Heading and button (compact, fixed width) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-[200px] shrink-0 space-y-8"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              FEATURED
              <br />
              <span className="text-white/40">WORK</span>
            </h2>
            
            <MagneticButton className="group relative px-5 py-2.5 border border-white/30 rounded-full overflow-hidden transition-all duration-300 hover:border-white/60 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              <span className="relative z-10 flex items-center gap-2 text-white text-xs font-medium tracking-wider">
                ALL WORK
                <motion.span
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  →
                </motion.span>
              </span>
              <motion.div
                className="absolute inset-0 bg-white/5"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: "left" }}
              />
            </MagneticButton>
          </motion.div>

          {/* Right side - Two column card layout */}
          <div className="flex-1 flex justify-center">
            <div className="flex gap-4 max-w-md">
              {/* Left column - 5 cards, starts lower */}
              <div className="flex flex-col gap-4 mt-16">
                {leftColumnCards.map((brand, index) => (
                  <WorkCard key={brand} name={brand} index={index} isInView={isInView} />
                ))}
              </div>
              
              {/* Right column - 4 cards */}
              <div className="flex flex-col gap-4">
                {rightColumnCards.map((brand, index) => (
                  <WorkCard key={brand} name={brand} index={index + 5} isInView={isInView} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WorkCard({ name, index, isInView }: { name: string; index: number; isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1]
      }}
      whileHover={{ 
        y: -5,
        boxShadow: "0 0 40px rgba(255,255,255,0.1)"
      }}
      className="group relative w-40 h-52 border border-white/10 bg-black/50 backdrop-blur-sm rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:border-white/30"
    >
      {/* Gradient background on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "linear-gradient(135deg, rgba(251,146,60,0.1) 0%, rgba(236,72,153,0.1) 50%, rgba(139,92,246,0.1) 100%)"
        }}
      />
      
      {/* Brand name */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-base font-bold text-white/40 group-hover:text-white/70 transition-colors duration-300">
          {name}
        </span>
      </div>

      {/* Bottom right icon */}
      <motion.div
        className="absolute bottom-3 right-3 w-6 h-6 border border-white/20 rounded-full flex items-center justify-center group-hover:border-white/40 transition-colors"
        whileHover={{ scale: 1.1 }}
      >
        <motion.span
          className="text-white/40 group-hover:text-white transition-colors text-xs"
          initial={{ rotate: 0 }}
          whileHover={{ rotate: 45 }}
        >
          +
        </motion.span>
      </motion.div>
    </motion.div>
  )
}
