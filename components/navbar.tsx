"use client"

import { motion } from "framer-motion"
import MagneticButton from "./magnetic-button"

const navItems = [
  { label: "MANIFESTO", href: "#manifesto" },
  { label: "WORKFLOW", href: "#workflow" },
]

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 md:py-6"
    >
      <div className="flex items-center justify-between backdrop-blur-md bg-black/20 rounded-full px-6 py-3 border border-white/5">
        {/* Logo */}
        <motion.a
          href="#"
          className="text-white font-bold text-lg md:text-xl tracking-wider"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          TECHATHON
        </motion.a>

        {/* Navigation Items */}
        <div className="flex items-center gap-4 md:gap-8">
          {navItems.map((item) => (
            <NavLink key={item.label} href={item.href} label={item.label} />
          ))}
          
          {/* Contact Button */}
          <MagneticButton className="group relative px-4 py-2 md:px-6 md:py-2.5 border border-white/30 rounded-full overflow-hidden transition-all duration-300 hover:border-white/60 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <span className="relative z-10 flex items-center gap-2 text-white text-xs md:text-sm font-medium tracking-wider">
              <span className="flex overflow-hidden">
                {"CONTACT US".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    whileHover={{
                      y: [0, -2, 0],
                      transition: { delay: i * 0.03, duration: 0.3 }
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
              <motion.span
                className="inline-block"
                initial={{ x: 0, y: 0 }}
                whileHover={{ x: 2, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                ↗
              </motion.span>
            </span>
            <motion.div
              className="absolute inset-0 bg-white/5"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </MagneticButton>
        </div>
      </div>
    </motion.nav>
  )
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <motion.a
      href={href}
      className="hidden md:flex items-center gap-1 text-white/70 text-sm font-medium tracking-wider transition-colors hover:text-white group"
      whileHover="hover"
    >
      <span>{label}</span>
      <motion.span
        variants={{
          hover: { x: 2, y: -2 }
        }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        ↗
      </motion.span>
    </motion.a>
  )
}
