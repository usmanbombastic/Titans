"use client"

import SmoothScroll from "@/components/smooth-scroll"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import MinimalTextSection from "@/components/minimal-text-section"
import TrustedBySection from "@/components/trusted-by-section"
import FeaturedWorkSection from "@/components/featured-work-section"
import CardExplosionSection from "@/components/card-explosion-section"
import RecognitionSection from "@/components/recognition-section"
import PlusExplosionSection from "@/components/plus-explosion-section"
import Footer from "@/components/footer"
import BottomUI from "@/components/bottom-ui"
import CinematicOrb from "@/components/cinematic-orb"

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-black text-white overflow-x-hidden">
        {/* The cinematic orb - main visual storytelling element */}
        <CinematicOrb />
        
        <Navbar />
        <HeroSection />
        <MinimalTextSection />
        <TrustedBySection />
        <FeaturedWorkSection />
        <CardExplosionSection />
        <RecognitionSection />
        <PlusExplosionSection />
        <Footer />
        <BottomUI />
      </main>
    </SmoothScroll>
  )
}
