"use client"

import React, { useEffect, useState } from 'react';
import { ShaderAnimation } from "@/app/components/ui/shader-animation";

interface IntroLoaderProps {
  name?: string;
  tagline?: string;
  onComplete: () => void;
}

export function IntroLoader({ 
  name = "Alex", 
  tagline = "See My Portfolio",
  onComplete 
}: IntroLoaderProps) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade out animation after 2.5 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 2500);

    // Call onComplete after fade out animation (total 3 seconds)
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-1000 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideUpDelay {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          40% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
        }
        
        .animate-slide-up-delay {
          animation: slideUpDelay 1.2s ease-out forwards;
        }
        
        .animate-pulse-slow {
          animation: pulse 2s ease-in-out infinite;
        }
      `}</style>
      
      {/* Shader Animation Background */}
      <div className="absolute inset-0 z-0">
        <ShaderAnimation />
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10 text-center space-y-6 px-4">
        {/* Name with animation */}
        <div className="animate-slide-up">
          <h1 className="text-6xl md:text-8xl font-bold bg-linear-to-r from-orange-400 via-yellow-400 to-amber-400 bg-clip-text text-transparent">
            I am {name}
          </h1>
        </div>
        
        {/* Tagline with delayed animation */}
        <div className="animate-slide-up-delay">
          <p className="text-2xl md:text-3xl text-white/90 font-light">
            {tagline}
          </p>
        </div>
        
        {/* Loading indicator */}
        <div className="flex justify-center gap-2 mt-12 animate-slide-up-delay">
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse-slow" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse-slow" style={{ animationDelay: '200ms' }}></div>
          <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse-slow" style={{ animationDelay: '400ms' }}></div>
        </div>
      </div>
    </div>
  );
}
