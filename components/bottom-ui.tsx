"use client"

import { motion } from "framer-motion"
import MagneticButton from "./magnetic-button"

const aiLogos = [
  { name: "ChatGPT", icon: "○" },
  { name: "Claude", icon: "◎" },
  { name: "DeepSeek", icon: "◉" },
  { name: "Gemini", icon: "◈" },
]

export default function BottomUI() {
  return (
    <>
      {/* AI Help Section - Not fixed */}
      <div className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <div className="space-y-2">
              <p className="text-xs text-white/40 tracking-wider">ASK AI FOR HELP</p>
              <div className="flex items-center gap-3">
                {aiLogos.map((ai) => (
                  <motion.div
                    key={ai.name}
                    whileHover={{ scale: 1.1 }}
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors cursor-pointer text-sm"
                    title={ai.name}
                  >
                    {ai.icon}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed bottom right button */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4">
        <motion.span
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-xs text-white/40 tracking-wider hidden md:block"
        >
          TECHATHON
        </motion.span>
        
        <MagneticButton className="group w-12 h-12 border border-white/20 rounded-lg bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center gap-1 hover:border-white/40 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300">
          <span className="w-4 h-[1px] bg-white/60 group-hover:bg-white transition-colors" />
          <span className="w-4 h-[1px] bg-white/60 group-hover:bg-white transition-colors" />
          <span className="w-4 h-[1px] bg-white/60 group-hover:bg-white transition-colors" />
        </MagneticButton>
      </div>
    </>
  )
}
