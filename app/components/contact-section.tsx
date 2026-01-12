"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from "lucide-react"
import { WaveBackground } from "@/app/components/ui/wave-background"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="relative min-h-screen bg-black py-20 px-4 overflow-hidden">
      {/* Three.js Wave Background */}
      <WaveBackground color="#fb923c" opacity={0.1} />
      
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-20 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-3 h-3 bg-orange-400 rounded-full animate-float opacity-40"></div>
        <div className="absolute bottom-32 right-1/4 w-2 h-2 bg-yellow-500 rounded-full animate-float-slow opacity-50" style={{ animationDelay: '0.7s' }}></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4 drop-shadow-lg animate-fade-in">
            Get In Touch
          </h2>
          <p className="text-xl text-orange-200 animate-fade-in">
            Have a project in mind? Let's work together!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8 animate-slide-in-left">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6 drop-shadow-md">
                Let's talk about everything!
              </h3>
              <p className="text-orange-100 text-lg mb-8">
                Don't hesitate to reach out if you want to collaborate on a project, 
                have a question, or just want to connect.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-linear-to-br from-orange-900/80 to-amber-900/70 rounded-lg border border-orange-600/50 hover:border-orange-400/90 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/50 backdrop-blur-sm hover:scale-105 cursor-pointer group">
                <div className="p-3 bg-orange-600/40 rounded-lg group-hover:bg-orange-500/60 transition-all duration-300 group-hover:scale-110">
                  <Mail className="h-6 w-6 text-orange-200 group-hover:animate-pulse" />
                </div>
                <div>
                  <p className="text-sm text-orange-200/80">Email</p>
                  <p className="text-white font-medium">alex@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-linear-to-br from-orange-900/80 to-amber-900/70 rounded-lg border border-orange-600/50 hover:border-orange-400/90 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/50 backdrop-blur-sm hover:scale-105 cursor-pointer group">
                <div className="p-3 bg-orange-600/40 rounded-lg group-hover:bg-orange-500/60 transition-all duration-300 group-hover:scale-110">
                  <Phone className="h-6 w-6 text-orange-200 group-hover:animate-pulse" />
                </div>
                <div>
                  <p className="text-sm text-orange-200/80">Phone</p>
                  <p className="text-white font-medium">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-linear-to-br from-orange-900/80 to-amber-900/70 rounded-lg border border-orange-600/50 hover:border-orange-400/90 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/50 backdrop-blur-sm hover:scale-105 cursor-pointer group">
                <div className="p-3 bg-orange-600/40 rounded-lg group-hover:bg-orange-500/60 transition-all duration-300 group-hover:scale-110">
                  <MapPin className="h-6 w-6 text-orange-200 group-hover:animate-pulse" />
                </div>
                <div>
                  <p className="text-sm text-orange-200/80">Location</p>
                  <p className="text-white font-medium">San Francisco, CA</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-orange-200 mb-4 font-medium">Follow me on social media</p>
              <div className="flex gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-amber-900/30 hover:bg-amber-800/60 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/50 hover:border-orange-500 hover:scale-125 hover:shadow-lg hover:shadow-orange-500/50"
                >
                  <Github className="h-6 w-6 transition-transform duration-300 hover:rotate-12" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-amber-900/30 hover:bg-amber-800/60 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/50 hover:border-orange-500 hover:scale-125 hover:shadow-lg hover:shadow-orange-500/50"
                >
                  <Linkedin className="h-6 w-6 transition-transform duration-300 hover:rotate-12" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-amber-900/30 hover:bg-amber-800/60 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/50 hover:border-orange-500 hover:scale-125 hover:shadow-lg hover:shadow-orange-500/50"
                >
                  <Twitter className="h-6 w-6 transition-transform duration-300 hover:rotate-12" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-linear-to-br from-orange-900/80 to-amber-900/70 p-8 rounded-xl border border-orange-600/50 backdrop-blur-sm shadow-2xl shadow-orange-900/40 animate-slide-in-right">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-orange-950/70 border border-orange-800/50 rounded-lg text-white placeholder:text-orange-300/50 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-500/50 transition-all backdrop-blur-sm hover:border-orange-700/70 focus:scale-[1.01] focus:shadow-lg focus:shadow-orange-500/20"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-orange-950/70 border border-orange-800/50 rounded-lg text-white placeholder:text-orange-300/50 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-500/50 transition-all backdrop-blur-sm hover:border-orange-700/70 focus:scale-[1.01] focus:shadow-lg focus:shadow-orange-500/20"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 bg-orange-950/70 border border-orange-800/50 rounded-lg text-white placeholder:text-orange-300/50 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-500/50 transition-all resize-none backdrop-blur-sm hover:border-orange-700/70 focus:scale-[1.01] focus:shadow-lg focus:shadow-orange-500/20"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-linear-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/60 active:scale-95"
              >
                Send Message
                <Send className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
