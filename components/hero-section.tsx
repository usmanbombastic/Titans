"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const textOpacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1])
  const textY = useTransform(scrollYProgress, [0.3, 0.5], [60, 0])

  return (
    <section id="hero-section" ref={containerRef} className="relative min-h-[200vh]">
      {/* Hero Content */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Center Text - appears on scroll */}
        <motion.div
          className="relative z-10 text-center px-4 max-w-4xl"
          style={{ opacity: textOpacity, y: textY }}
        >
          <motion.h1
            className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight leading-none"
          >
            <span className="block">WE CREATE</span>
            <span className="block mt-2 md:mt-4 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-400 bg-clip-text text-transparent">
              DIGITAL MAGIC
            </span>
          </motion.h1>
        </motion.div>

        {/* Noise overlay */}
        <div 
          className="absolute inset-0 opacity-[0.015] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>
    </section>
  )
}
