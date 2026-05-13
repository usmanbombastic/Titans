"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export default function PlusExplosionSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [showText, setShowText] = useState(false)
  const [showFlash, setShowFlash] = useState(false)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const rotation = useTransform(scrollYProgress, [0.2, 0.5], [0, 45])
  const scale = useTransform(scrollYProgress, [0.2, 0.4, 0.55], [1, 6, 50])
  const plusOpacity = useTransform(scrollYProgress, [0.48, 0.55], [1, 0])

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      setShowText(value > 0.55)
      // Trigger flash effect at the explosion moment
      if (value > 0.5 && value < 0.55) {
        setShowFlash(true)
        setTimeout(() => setShowFlash(false), 150)
      }
    })
    return unsubscribe
  }, [scrollYProgress])

  return (
    <section id="plus-explosion-section" ref={containerRef} className="relative min-h-[200vh] overflow-hidden">
      <div className="sticky top-0 h-screen flex items-center justify-center bg-black">
        {/* Screen flash effect */}
        <motion.div
          className="absolute inset-0 bg-orange-500/30 pointer-events-none z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: showFlash ? 1 : 0 }}
          transition={{ duration: 0.1 }}
        />

        {/* Plus sign that transforms to X */}
        <motion.div
          className="absolute text-[150px] md:text-[300px] font-thin select-none"
          style={{
            rotate: rotation,
            scale,
            opacity: plusOpacity,
            color: "#f97316",
            textShadow: "0 0 80px rgba(249, 115, 22, 0.6), 0 0 160px rgba(249, 115, 22, 0.3)",
          }}
        >
          +
        </motion.div>

        {/* Revealed text */}
        <motion.div
          className="relative z-10 text-center px-4 max-w-6xl"
          initial={{ opacity: 0 }}
          animate={showText ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {[
            "DESIGN IS NOT",
            "JUST WHAT IT LOOKS LIKE",
            "DESIGN IS HOW",
            "IT WORKS"
          ].map((line, i) => (
            <motion.h2
              key={i}
              className={`text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight ${i === 3 ? "text-orange-400" : ""}`}
              initial={{ opacity: 0, y: 40 }}
              animate={showText ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ 
                duration: 0.7, 
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              {line}
            </motion.h2>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
