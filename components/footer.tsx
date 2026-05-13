"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import MagneticButton from "./magnetic-button"

const footerColumns = [
  {
    title: "SITE MAP",
    links: ["Home", "About", "Work", "Contact"]
  },
  {
    title: "CONNECT",
    links: ["LinkedIn", "Instagram", "YouTube", "Twitter"]
  },
  {
    title: "OFFICES",
    links: ["London", "Karachi", "Dubai", "Toronto"]
  },
  {
    title: "ADMINS",
    links: ["Login", "Dashboard", "Support", "Privacy"]
  }
]

export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <footer ref={ref} className="relative py-32 md:py-40 px-6 md:px-12 lg:px-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-12 lg:gap-16">
          {/* Left side - CTA (40%) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[40%] flex-shrink-0 space-y-8"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
              HOW ABOUT WE
              <br />
              DO A THING OR 2
              <br />
              <span className="text-white/40">TOGETHER</span>
            </h2>
            
            <MagneticButton className="group relative px-6 py-3 border border-white/30 rounded-full overflow-hidden transition-all duration-300 hover:border-white/60 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]">
              <span className="relative z-10 flex items-center gap-3 text-white text-sm font-medium tracking-wider">
                GET IN TOUCH
                <motion.span
                  className="inline-block"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  →
                </motion.span>
              </span>
              <motion.div
                className="absolute inset-0 bg-white/10"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: "left" }}
              />
            </MagneticButton>
          </motion.div>

          {/* Right side - 4 aligned columns (60%) */}
          <div className="w-full lg:w-[60%] grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {footerColumns.map((column, colIndex) => (
              <motion.div
                key={column.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: colIndex * 0.1,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="space-y-4"
              >
                <h3 className="text-[10px] font-medium text-white/40 tracking-widest uppercase">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <p className="text-[10px] text-white/40 tracking-wider">
            © 2024 TECHATHON. All rights reserved.
          </p>
          <p className="text-[10px] text-white/40 tracking-wider">
            Crafted with passion in multiple timezones.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
