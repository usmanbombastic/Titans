"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const cardData = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  xFactor: (Math.random() - 0.5) * 2,
  yFactor: (Math.random() - 0.5) * 2,
  rotationFactor: (Math.random() - 0.5) * 60,
}))

function ExplodingCard({ 
  xFactor, 
  yFactor, 
  rotationFactor, 
  spread 
}: { 
  xFactor: number
  yFactor: number
  rotationFactor: number
  spread: ReturnType<typeof useTransform<number, number>>
}) {
  const x = useTransform(spread, [0, 1, 2], [0, xFactor * 100, xFactor * 800])
  const y = useTransform(spread, [0, 1, 2], [0, yFactor * 100, yFactor * 600])
  const rotate = useTransform(spread, [0, 1, 2], [0, rotationFactor, rotationFactor * 2])
  const scale = useTransform(spread, [0, 0.5, 2], [0.5, 1, 0.2])
  const opacity = useTransform(spread, [1.5, 2], [1, 0])

  return (
    <motion.div
      className="absolute w-16 h-24 md:w-24 md:h-36 border border-white/20 bg-black/80 rounded-lg backdrop-blur-sm"
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
      }}
    />
  )
}

export default function CardExplosionSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [showText, setShowText] = useState(false)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const spread = useTransform(scrollYProgress, [0, 0.3, 0.5], [0, 1, 2])
  const cardsOpacity = useTransform(scrollYProgress, [0.4, 0.5], [1, 0])

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      setShowText(value > 0.5)
    })
    return unsubscribe
  }, [scrollYProgress])

  return (
    <section id="card-explosion-section" ref={containerRef} className="relative min-h-[150vh] overflow-hidden">
      <div className="sticky top-0 h-screen flex items-center justify-center">
        {/* Exploding cards */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: cardsOpacity }}
        >
          {cardData.map((card) => (
            <ExplodingCard
              key={card.id}
              xFactor={card.xFactor}
              yFactor={card.yFactor}
              rotationFactor={card.rotationFactor}
              spread={spread}
            />
          ))}
        </motion.div>

        {/* Revealed text */}
        <motion.div
          className="relative z-10 text-center px-4 max-w-5xl"
          initial={{ opacity: 0, y: 50 }}
          animate={showText ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {["WE DON'T JUST BUILD", "WE CRAFT EXPERIENCES", "THAT MATTER"].map((line, i) => (
            <motion.h2
              key={i}
              className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={showText ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ 
                duration: 0.6, 
                delay: i * 0.15,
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
