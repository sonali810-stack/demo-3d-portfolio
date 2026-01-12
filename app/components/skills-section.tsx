"use client"

import { Code, Database, Cloud, Smartphone, Palette, Zap } from "lucide-react"
import { GeometricBackground } from "@/app/components/ui/geometric-background"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    description: "Proficient in multiple programming languages with strong focus on C++, JavaScript, and TypeScript",
    skills: ["C++", "JavaScript", "TypeScript", "Python"],
    badge: "Expert",
    badgeColor: "bg-orange-600",
    count: "8 languages"
  },
  {
    title: "Frontend Development",
    icon: Code,
    description: "Modern frontend technologies with React, Next.js, and Tailwind CSS",
    skills: ["React.js", "Next.js", "Tailwind CSS"],
    badge: "Advanced",
    badgeColor: "bg-orange-500",
    count: "5 frameworks"
  },
  {
    title: "Backend & APIs",
    icon: Database,
    description: "Server-side development with Node.js, Express.js, and RESTful APIs",
    skills: ["Node.js", "Express.js", "PHP"],
    badge: "Proficient",
    badgeColor: "bg-amber-600",
    count: "4 technologies"
  },
  {
    title: "Databases",
    icon: Database,
    description: "Database design and management across SQL and NoSQL platforms",
    skills: ["MongoDB", "MySQL", "Firebase Firestore"],
    badge: "Active",
    badgeColor: "bg-amber-700",
    count: "4 systems"
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    description: "Cloud platforms and deployment automation",
    skills: ["AWS", "Docker", "Git", "CI/CD"],
    badge: "Active",
    badgeColor: "bg-amber-700",
    count: "4 platforms"
  },
  {
    title: "Development Tools",
    icon: Zap,
    description: "Modern development tools and workflows",
    skills: ["VS Code", "GitHub", "Figma", "Postman", "Webpack"],
    badge: "Active",
    badgeColor: "bg-amber-700",
    count: "5 tools"
  }
]

export function SkillsSection() {
  return (
    <section id="skills" className="relative min-h-screen bg-black py-20 px-4 overflow-hidden">
      {/* Three.js Geometric Shapes Background */}
      <GeometricBackground shapeCount={25} color="#fb923c" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 right-1/4 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-2/3 right-20 w-3 h-3 bg-orange-400 rounded-full animate-float opacity-50"></div>
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-yellow-500 rounded-full animate-float-slow opacity-40" style={{ animationDelay: '1.2s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-linear-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Proficient in modern technologies across the full stack development spectrum
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="group relative p-6 bg-linear-to-br from-amber-950/40 via-orange-950/30 to-black rounded-xl border border-amber-900/30 hover:border-orange-500/70 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/30 hover:scale-105 transform animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-br from-orange-600/0 to-amber-600/0 group-hover:from-orange-600/5 group-hover:to-amber-600/10 transition-all duration-500 rounded-xl pointer-events-none"></div>
                
                {/* Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className={`px-3 py-1 text-xs font-semibold text-white rounded-full ${category.badgeColor} group-hover:scale-110 transition-transform duration-300 inline-block`}>
                    {category.badge}
                  </span>
                </div>

                {/* Icon and Title */}
                <div className="flex items-start gap-4 mb-4 relative z-10">
                  <div className="p-3 bg-amber-900/40 rounded-lg group-hover:bg-orange-700/50 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-6 w-6 text-orange-400 group-hover:text-orange-300 transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {category.title}
                    </h3>
                    <p className="text-sm text-amber-600/80">{category.count}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4">
                  {category.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 relative z-10">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 text-sm bg-amber-900/40 text-orange-200 rounded-md hover:bg-orange-700/60 hover:text-white transition-all duration-300 border border-amber-800/30 hover:border-orange-500/70 font-medium hover:scale-110 hover:shadow-lg hover:shadow-orange-500/50 cursor-pointer"
                      style={{ animationDelay: `${(index * 100) + (skillIndex * 50)}ms` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
