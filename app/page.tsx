"use client"

import { useState, useEffect } from "react"
import { HeroSection } from "@/app/components/hero-section"
import { IntroductionSection } from "@/app/components/introduction-section"
import { PortfolioSection } from "@/app/components/portfolio-section"
import { SkillsSection } from "@/app/components/skills-section"
import { EducationSection } from "@/app/components/education-section"
import { ContactSection } from "@/app/components/contact-section"
import { IntroLoader } from "@/app/components/ui/intro-loader"
import { Navbar } from "@/app/components/navbar"
import { Footer } from "@/app/components/footer"

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);
  const [hasVisited, setHasVisited] = useState(false);

  useEffect(() => {
    // Check if user has visited before
    const visited = sessionStorage.getItem('hasVisited');
    if (visited) {
      setShowLoader(false);
      setHasVisited(true);
    }
  }, []);

  const handleLoaderComplete = () => {
    sessionStorage.setItem('hasVisited', 'true');
    setShowLoader(false);
    setHasVisited(true);
  };

  return (
    <>
      {showLoader && !hasVisited && (
        <IntroLoader 
          name="Alex" 
          tagline="See My Portfolio" 
          onComplete={handleLoaderComplete}
        />
      )}
      
      <Navbar />
      
      <main className={`transition-opacity duration-1000 ${showLoader ? 'opacity-0' : 'opacity-100'}`}>
        <div id="home">
          <HeroSection />
        </div>
        <IntroductionSection />
        <PortfolioSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      
      <Footer />
    </>
  )
}
