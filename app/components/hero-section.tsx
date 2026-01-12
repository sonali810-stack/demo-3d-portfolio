"use client"

import Hero from "@/app/components/ui/animated-shader-hero"

export function HeroSection() {
  const handleViewWork = () => {
    // Scroll to portfolio section
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContact = () => {
    // Navigate to contact or open contact modal
    console.log('Contact clicked');
  };

  return (
    <Hero
      trustBadge={{
        text: "Trusted by forward-thinking teams.",
        icons: ["✨", "🚀", "⭐"]
      }}
      headline={{
        line1: "HI' I'M ALEX",
        line2: "fullstack And AI developer",
      }}
      subtitle="Full Stack Developer crafting immersive digital experiences with cutting-edge technologies — fast, responsive, and pixel-perfect."
      buttons={{
        primary: {
          text: "View My Work",
          onClick: handleViewWork
        },
        secondary: {
          text: "Get In Touch",
          onClick: handleContact
        }
      }}
    />
  )
}
