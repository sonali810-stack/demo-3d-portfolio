import Image from "next/image"
import { ExternalLink, Github, Star, GitFork, Calendar } from "lucide-react"
import { WaveBackground } from "@/app/components/ui/wave-background"

const projects = [
  {
    id: 1,
    title: "PortFolio",
    description: "PortFolio - A TypeScript project with live demo available.",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 0,
    forks: 0,
    date: "Jan 7, 2026",
    updated: "Updated Jan 7, 2026",
    github: "https://github.com",
    live: "https://example.com",
    isLive: true
  },
  {
    id: 2,
    title: "Contact Mangment Assignment",
    description: "Contact Mangment Assignment - A JavaScript project with live demo available.",
    language: "JavaScript",
    languageColor: "#f1e05a",
    stars: 0,
    forks: 0,
    date: "Jan 2, 2026",
    updated: "Updated Jan 2, 2026",
    github: "https://github.com",
    live: "https://example.com",
    isLive: true
  },
  {
    id: 3,
    title: "Grey Labs Assignment",
    description: "Grey Labs Assignment - A JavaScript project with live demo available.",
    language: "JavaScript",
    languageColor: "#f1e05a",
    stars: 0,
    forks: 0,
    date: "Jan 2, 2026",
    updated: "Updated Jan 2, 2026",
    github: "https://github.com",
    live: "https://example.com",
    isLive: true
  },
  {
    id: 4,
    title: "AI Interview Prep",
    description: "AI Interview Prep - A TypeScript project with live demo available.",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 0,
    forks: 0,
    date: "Dec 29, 2025",
    updated: "Updated Dec 29, 2025",
    github: "https://github.com",
    live: "https://example.com",
    isLive: false
  },
  {
    id: 5,
    title: "Productivity OS",
    description: "Productivity OS - A TypeScript project with live demo available.",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 1,
    forks: 0,
    date: "Dec 29, 2025",
    updated: "Updated Dec 29, 2025",
    github: "https://github.com",
    live: "https://example.com",
    isLive: false
  }
]

export function PortfolioSection() {
  return (
    <section id="projects" className="relative min-h-screen bg-black py-20 px-4 overflow-hidden">
      {/* Three.js Wave Background */}
      <WaveBackground color="#f59e0b" opacity={0.12} />
      
      {/* Animated Background Grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-orange-600/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-40 right-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/3 right-10 w-2 h-2 bg-orange-400 rounded-full animate-float opacity-60"></div>
        <div className="absolute bottom-1/4 left-20 w-3 h-3 bg-yellow-500 rounded-full animate-float-slow opacity-40" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-linear-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            A showcase of my latest GitHub projects demonstrating full-stack development and problem-solving skills
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group relative overflow-hidden rounded-xl bg-linear-to-br from-amber-950/40 via-orange-950/30 to-black border border-amber-900/30 hover:border-orange-500/70 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/30 transform hover:-translate-y-2 hover:scale-105 animate-fade-in-up cursor-pointer"
              style={{ animationDelay: `${project.id * 100}ms` }}
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-linear-to-br from-orange-600/0 via-orange-500/0 to-amber-600/0 group-hover:from-orange-600/10 group-hover:via-orange-500/5 group-hover:to-amber-600/10 transition-all duration-500 pointer-events-none"></div>
              {/* Project Content */}
              <div className="p-6 relative z-10">
                {/* Title and Language */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition-all duration-300 group-hover:translate-x-1">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span 
                      className="w-3 h-3 rounded-full animate-pulse group-hover:scale-125 transition-transform duration-300" 
                      style={{ backgroundColor: project.languageColor }}
                    ></span>
                    <span className="text-sm text-gray-400 group-hover:text-orange-300 transition-colors">{project.language}</span>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    <span>{project.stars}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitFork className="h-4 w-4" />
                    <span>{project.forks}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span className="text-xs">{project.date}</span>
                  </div>
                </div>
                
                {/* Live Badge and Updated */}
                <div className="flex items-center justify-between mb-4">
                  {project.isLive && (
                    <span className="px-2 py-1 text-xs font-semibold bg-amber-900/40 text-orange-400 rounded border border-amber-800/50">
                      Live
                    </span>
                  )}
                  <span className="text-xs text-gray-500">{project.updated}</span>
                </div>
                
                {/* Links */}
                <div className="flex gap-3">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-amber-900/40 hover:bg-amber-800/50 text-orange-300 rounded-lg transition-all duration-300 border border-amber-800/30 text-sm font-medium"
                  >
                    <Github className="h-4 w-4" />
                    Code
                  </a>
                  <a 
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all duration-300 text-sm font-medium"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
