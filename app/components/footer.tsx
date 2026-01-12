"use client"

import { Heart, Github, Linkedin, Twitter, Mail, Code2 } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-orange-900/30 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold bg-linear-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent mb-4">
              Alex Smith
            </h3>
            <p className="text-gray-400">
              Full Stack Developer passionate about creating beautiful and functional web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Introduction", "Projects", "Skills", "Education", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-orange-400 transition-all duration-300 hover:translate-x-2 inline-block"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4 mb-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-amber-900/30 hover:bg-amber-800/60 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/50 hover:border-orange-500 hover:scale-125 hover:shadow-lg hover:shadow-orange-500/50"
              >
                <Github className="h-5 w-5 transition-transform duration-300 hover:rotate-12" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-amber-900/30 hover:bg-amber-800/60 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/50 hover:border-orange-500 hover:scale-125 hover:shadow-lg hover:shadow-orange-500/50"
              >
                <Linkedin className="h-5 w-5 transition-transform duration-300 hover:rotate-12" />
              </a>
              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-amber-900/30 hover:bg-amber-800/60 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/50 hover:border-orange-500 hover:scale-125 hover:shadow-lg hover:shadow-orange-500/50"
              >
                <Code2 className="h-5 w-5 transition-transform duration-300 hover:rotate-12" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-amber-900/30 hover:bg-amber-800/60 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/50 hover:border-orange-500 hover:scale-125 hover:shadow-lg hover:shadow-orange-500/50"
              >
                <Twitter className="h-5 w-5 transition-transform duration-300 hover:rotate-12" />
              </a>
              <a
                href="mailto:alex@example.com"
                className="p-2 bg-amber-900/30 hover:bg-amber-800/60 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/50 hover:border-orange-500 hover:scale-125 hover:shadow-lg hover:shadow-orange-500/50"
              >
                <Mail className="h-5 w-5 transition-transform duration-300 hover:rotate-12" />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              alex@example.com<br />
              +1 (555) 123-4567
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-orange-700/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} Alex Smith. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500 fill-red-500 animate-pulse" /> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
