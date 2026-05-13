"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function CinematicOrb() {
  const orbRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const currentMouseRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!orbRef.current) return

    const orb = orbRef.current

    // Initial state - massive centered orb
    gsap.set(orb, {
      xPercent: -50,
      yPercent: -50,
      left: "50%",
      top: "50%",
      scale: 1,
      opacity: 1,
      filter: "blur(0px)",
    })

    const ctx = gsap.context(() => {
      // SCROLL TRANSITION 1: Hero section
      // Orb drifts to RIGHT, scales down, becomes partially visible
      ScrollTrigger.create({
        trigger: "#hero-section",
        start: "top top",
        end: "bottom top",
        scrub: 2,
        onUpdate: (self) => {
          const progress = self.progress
          gsap.to(orb, {
            left: `${50 + progress * 50}%`,
            scale: 1 - progress * 0.3,
            duration: 0.1,
            ease: "none",
            overwrite: "auto",
          })
        },
      })

      // SCROLL TRANSITION 2: Minimal Text section
      // Orb continues right, opacity lowers, blur increases, dissolves like vapor
      ScrollTrigger.create({
        trigger: "#minimal-text-section",
        start: "top 80%",
        end: "bottom 20%",
        scrub: 2,
        onUpdate: (self) => {
          const progress = self.progress
          gsap.to(orb, {
            left: `${100 + progress * 20}%`,
            opacity: 1 - progress,
            filter: `blur(${progress * 80}px)`,
            scale: 0.7 - progress * 0.3,
            duration: 0.1,
            ease: "none",
            overwrite: "auto",
          })
        },
      })

      // TRUSTED BY SECTION: No orb visible (already faded out from previous)

      // ORB RE-ENTRY: Featured Work section
      // Orb re-enters from LEFT, half visible, dramatic entrance
      ScrollTrigger.create({
        trigger: "#featured-work-section",
        start: "top 100%",
        end: "top 40%",
        scrub: 2,
        onUpdate: (self) => {
          const progress = self.progress
          gsap.to(orb, {
            left: `${-40 + progress * 40}%`,
            top: "50%",
            opacity: progress * 0.7,
            filter: `blur(${(1 - progress) * 60}px)`,
            scale: 0.5 + progress * 0.3,
            duration: 0.1,
            ease: "none",
            overwrite: "auto",
          })
        },
      })

      // FEATURED WORK ORB MOTION: Vertical drift while scrolling through cards
      ScrollTrigger.create({
        trigger: "#featured-work-section",
        start: "top 40%",
        end: "bottom 20%",
        scrub: 2.5,
        onUpdate: (self) => {
          const progress = self.progress
          gsap.to(orb, {
            top: `${50 + progress * 30}%`,
            left: `${progress * 8}%`,
            scale: 0.8 - progress * 0.15,
            duration: 0.1,
            ease: "none",
            overwrite: "auto",
          })
        },
      })

      // CENTER EXPLOSION SECTION: Orb moves to center, shrinks, then pulses
      ScrollTrigger.create({
        trigger: "#card-explosion-section",
        start: "top 90%",
        end: "top 30%",
        scrub: 2,
        onUpdate: (self) => {
          const progress = self.progress
          gsap.to(orb, {
            left: `${8 + progress * 42}%`,
            top: `${80 - progress * 30}%`,
            scale: 0.65 - progress * 0.15,
            opacity: 0.7 + progress * 0.2,
            filter: "blur(0px)",
            duration: 0.1,
            ease: "none",
            overwrite: "auto",
          })
        },
      })

      // Card explosion shockwave - orb pulses and dissolves
      ScrollTrigger.create({
        trigger: "#card-explosion-section",
        start: "center center",
        end: "bottom 30%",
        scrub: 1.5,
        onUpdate: (self) => {
          const progress = self.progress
          const pulseScale = 0.5 + Math.sin(progress * Math.PI) * 0.4
          gsap.to(orb, {
            scale: pulseScale,
            filter: `blur(${progress * 60}px)`,
            opacity: 0.9 - progress * 0.9,
            duration: 0.1,
            ease: "none",
            overwrite: "auto",
          })
        },
      })

      // RECOGNITION SECTION: Orb returns from left, subtle and atmospheric
      ScrollTrigger.create({
        trigger: "#recognition-section",
        start: "top 100%",
        end: "top 50%",
        scrub: 2,
        onUpdate: (self) => {
          const progress = self.progress
          gsap.to(orb, {
            left: `${-35 + progress * 30}%`,
            top: "50%",
            opacity: progress * 0.4,
            filter: `blur(${(1 - progress) * 40 + 15}px)`,
            scale: 0.45,
            duration: 0.1,
            ease: "none",
            overwrite: "auto",
          })
        },
      })

      // Recognition section floating
      ScrollTrigger.create({
        trigger: "#recognition-section",
        start: "top 50%",
        end: "bottom 30%",
        scrub: 2.5,
        onUpdate: (self) => {
          const progress = self.progress
          gsap.to(orb, {
            top: `${50 + progress * 25}%`,
            duration: 0.1,
            ease: "none",
            overwrite: "auto",
          })
        },
      })

      // PLUS TO CROSS EXPLOSION: Compress then explode
      ScrollTrigger.create({
        trigger: "#plus-explosion-section",
        start: "top 90%",
        end: "top 50%",
        scrub: 1.5,
        onUpdate: (self) => {
          const progress = self.progress
          gsap.to(orb, {
            left: `${-5 + progress * 55}%`,
            top: "50%",
            scale: 0.45 - progress * 0.25,
            opacity: 0.4 + progress * 0.4,
            filter: `blur(${(1 - progress) * 15}px)`,
            duration: 0.1,
            ease: "none",
            overwrite: "auto",
          })
        },
      })

      // Final explosion - massive radial burst
      ScrollTrigger.create({
        trigger: "#plus-explosion-section",
        start: "center center",
        end: "center 20%",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress
          gsap.to(orb, {
            scale: 0.2 + progress * 5,
            opacity: 0.8 - progress * 0.8,
            filter: `blur(${progress * 120}px)`,
            duration: 0.1,
            ease: "power2.out",
            overwrite: "auto",
          })
        },
      })
    })

    // Mouse interaction for hero section
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      }
    }

    // Smooth mouse interpolation
    const animateMouse = () => {
      currentMouseRef.current.x += (mouseRef.current.x - currentMouseRef.current.x) * 0.04
      currentMouseRef.current.y += (mouseRef.current.y - currentMouseRef.current.y) * 0.04

      const scrollY = window.scrollY
      const heroHeight = document.getElementById("hero-section")?.offsetHeight || window.innerHeight * 2

      if (scrollY < heroHeight * 0.4 && orbRef.current) {
        const intensity = 1 - scrollY / (heroHeight * 0.4)
        orbRef.current.style.setProperty("--mouse-x", `${currentMouseRef.current.x * 40 * intensity}px`)
        orbRef.current.style.setProperty("--mouse-y", `${currentMouseRef.current.y * 40 * intensity}px`)
      } else if (orbRef.current) {
        orbRef.current.style.setProperty("--mouse-x", "0px")
        orbRef.current.style.setProperty("--mouse-y", "0px")
      }

      rafRef.current = requestAnimationFrame(animateMouse)
    }

    window.addEventListener("mousemove", handleMouseMove)
    rafRef.current = requestAnimationFrame(animateMouse)

    return () => {
      ctx.revert()
      window.removeEventListener("mousemove", handleMouseMove)
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div
        ref={orbRef}
        className="absolute w-[55vw] h-[55vw] max-w-[750px] max-h-[750px] orb-container"
        style={{
          transform: "translate(var(--mouse-x, 0px), var(--mouse-y, 0px))",
        }}
      >
        {/* Main orb body with layered gradients */}
        <div className="absolute inset-0 rounded-full animate-orb-breathe">
          {/* Core gradient layer */}
          <div
            className="absolute inset-0 rounded-full animate-orb-rotate"
            style={{
              background: `
                radial-gradient(ellipse 85% 65% at 25% 25%, rgba(255, 90, 40, 0.95) 0%, transparent 55%),
                radial-gradient(ellipse 65% 85% at 75% 65%, rgba(255, 40, 100, 0.85) 0%, transparent 55%),
                radial-gradient(ellipse 75% 75% at 50% 50%, rgba(180, 40, 255, 0.75) 0%, transparent 65%),
                radial-gradient(ellipse 55% 65% at 65% 35%, rgba(40, 100, 255, 0.65) 0%, transparent 55%),
                radial-gradient(circle at 50% 50%, rgba(255, 140, 40, 0.55) 0%, transparent 75%)
              `,
              filter: "blur(50px)",
              mixBlendMode: "screen",
            }}
          />

          {/* Secondary plasma layer */}
          <div
            className="absolute inset-[-15%] rounded-full animate-orb-counter-rotate"
            style={{
              background: `
                radial-gradient(ellipse 75% 55% at 35% 65%, rgba(255, 70, 140, 0.75) 0%, transparent 55%),
                radial-gradient(ellipse 55% 75% at 65% 25%, rgba(90, 190, 255, 0.65) 0%, transparent 55%),
                radial-gradient(ellipse 65% 65% at 50% 50%, rgba(255, 190, 90, 0.55) 0%, transparent 65%)
              `,
              filter: "blur(70px)",
              mixBlendMode: "screen",
            }}
          />

          {/* Outer glow layer */}
          <div
            className="absolute inset-[-25%] rounded-full animate-orb-glow"
            style={{
              background: `
                radial-gradient(circle at 50% 50%, rgba(255, 90, 140, 0.45) 0%, rgba(255, 40, 90, 0.2) 35%, transparent 75%)
              `,
              filter: "blur(100px)",
            }}
          />

          {/* Inner bright core */}
          <div
            className="absolute inset-[15%] rounded-full"
            style={{
              background: `
                radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 190, 140, 0.25) 35%, transparent 65%)
              `,
              filter: "blur(25px)",
              mixBlendMode: "overlay",
            }}
          />

          {/* Noise texture overlay for organic feel */}
          <div
            className="absolute inset-0 rounded-full opacity-25 mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
