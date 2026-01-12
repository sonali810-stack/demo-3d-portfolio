"use client"

import Image from "next/image"
import { Download, MapPin, Mail, Linkedin, Github, Code2 } from "lucide-react"
import { ParticlesBackground } from "@/app/components/ui/particles-background"

export function IntroductionSection() {
  return (
    <section id="introduction" className="relative min-h-screen bg-black py-20 px-4 overflow-hidden">
      {/* Three.js Particles Background */}
      <ParticlesBackground particleCount={600} particleColor="#fb923c" speed={0.3} />
      
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-orange-500 rounded-full animate-float opacity-60"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-yellow-500 rounded-full animate-float-slow opacity-40" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-orange-400 rounded-full animate-float opacity-50" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-amber-500 rounded-full animate-float-slow opacity-30" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-20 right-10 w-3 h-3 bg-orange-500 rounded-full animate-float opacity-40" style={{ animationDelay: '1.5s' }}></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="relative animate-fade-in">
            <div className="relative w-full aspect-square max-w-md mx-auto group cursor-pointer">
              <div className="absolute inset-0 bg-linear-to-r from-orange-600 to-amber-600 rounded-2xl blur-3xl opacity-30 animate-pulse group-hover:opacity-50 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-linear-to-r from-orange-500 to-yellow-500 rounded-2xl blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop"
                alt="Profile"
                fill
                className="object-cover rounded-2xl border-4 border-orange-700/40 shadow-2xl shadow-orange-900/50 relative z-10 transition-all duration-700 group-hover:scale-105 group-hover:rotate-2 group-hover:border-orange-500/60"
              />
            </div>
          </div>

          {/* Introduction Content */}
          <div className="space-y-6 animate-slide-in-right">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                Hi, I'm <span className="bg-linear-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">Alex Smith</span>
              </h2>
              <p className="text-xl text-orange-200 mb-2 font-semibold">Full Stack Developer</p>
              <div className="flex items-center gap-2 text-orange-200/90">
                <MapPin className="h-4 w-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>

            <p className="text-lg text-white/90 leading-relaxed drop-shadow-md">
              I'm a passionate full-stack developer with 5+ years of experience building modern web applications. 
              I specialize in React, Node.js, and cloud technologies. I love creating beautiful, performant, 
              and user-friendly applications that solve real-world problems.
            </p>

            <p className="text-lg text-white/90 leading-relaxed drop-shadow-md">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
              or sharing my knowledge through technical writing and mentoring.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="mailto:alex@example.com"
                className="flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-orange-500/50 animate-scale-up"
                style={{ animationDelay: '0.6s' }}
              >
                <Mail className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
                Email Me
              </a>
              <a
                href="#"
                className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-gray-500/50 animate-scale-up"
                style={{ animationDelay: '0.7s' }}
              >
                <Download className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-1" />
                Download CV
              </a>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-amber-900/30 hover:bg-amber-800/60 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/50 hover:border-orange-500 hover:scale-125 hover:shadow-lg hover:shadow-orange-500/50 animate-bounce-in"
                style={{ animationDelay: '0.8s' }}
              >
                <Github className="h-6 w-6 transition-transform duration-300 hover:rotate-12" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-amber-900/30 hover:bg-amber-800/60 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/50 hover:border-orange-500 hover:scale-125 hover:shadow-lg hover:shadow-orange-500/50 animate-bounce-in"
                style={{ animationDelay: '0.9s' }}
              >
                <Linkedin className="h-6 w-6 transition-transform duration-300 hover:rotate-12" />
              </a>
              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-amber-900/30 hover:bg-amber-800/40 text-orange-300 rounded-lg transition-colors border border-amber-800/50"
              >
                <Code2 className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
