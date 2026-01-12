"use client"

import { GraduationCap, Award, BookOpen } from "lucide-react"
import { ParticlesBackground } from "@/app/components/ui/particles-background"

const education = [
  {
    degree: "Master of Computer Science",
    institution: "Stanford University",
    location: "Stanford, CA",
    period: "2018 - 2020",
    description: "Specialized in Artificial Intelligence and Machine Learning. GPA: 3.9/4.0",
    achievements: ["Dean's List", "Research Assistant", "Published 2 papers"]
  },
  {
    degree: "Bachelor of Science in Computer Engineering",
    institution: "University of California, Berkeley",
    location: "Berkeley, CA",
    period: "2014 - 2018",
    description: "Focus on Software Engineering and Web Development. GPA: 3.8/4.0",
    achievements: ["Summa Cum Laude", "President of CS Club", "Hackathon Winner"]
  }
]

const certifications = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2023"
  },
  {
    title: "Professional Scrum Master (PSM I)",
    issuer: "Scrum.org",
    date: "2022"
  },
  {
    title: "Google Cloud Professional Developer",
    issuer: "Google Cloud",
    date: "2022"
  },
  {
    title: "Meta Front-End Developer",
    issuer: "Meta (Coursera)",
    date: "2021"
  }
]

export function EducationSection() {
  return (
    <section id="education" className="relative min-h-screen bg-black py-20 px-4 overflow-hidden">
      {/* Three.js Particles Background */}
      <ParticlesBackground particleCount={500} particleColor="#fbbf24" speed={0.4} />
      
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-1/4 right-20 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4 drop-shadow-lg animate-fade-in">
            Education & Certifications
          </h2>
          <p className="text-xl text-orange-200 animate-fade-in">
            My academic background and professional certifications
          </p>
        </div>

        {/* Education */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="h-8 w-8 text-orange-400" />
            <h3 className="text-3xl font-bold text-white">Education</h3>
          </div>
          
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="relative p-6 bg-linear-to-br from-orange-900/80 to-amber-900/70 rounded-xl border border-orange-600/50 hover:border-orange-400/90 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/50 backdrop-blur-sm transform hover:-translate-y-2 hover:scale-[1.02] animate-fade-in-up group cursor-pointer"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-br from-orange-600/0 to-amber-600/0 group-hover:from-orange-600/10 group-hover:to-amber-600/10 transition-all duration-500 rounded-xl pointer-events-none"></div>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 relative z-10">
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors duration-300">
                      {edu.degree}
                    </h4>
                    <p className="text-lg text-orange-400 mb-1 group-hover:text-orange-300 transition-colors">
                      {edu.institution}
                    </p>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                      {edu.location}
                    </p>
                  </div>
                  <span className="inline-block mt-2 md:mt-0 px-4 py-2 bg-orange-600/20 text-orange-400 rounded-full text-sm font-medium group-hover:bg-orange-500/30 group-hover:scale-110 transition-all duration-300">
                    {edu.period}
                  </span>
                </div>
                
                <p className="text-gray-300 mb-4">
                  {edu.description}
                </p>
                
                <div className="flex flex-wrap gap-2 relative z-10">
                  {edu.achievements.map((achievement, i) => (
                    <span
                      key={i}
                      className="flex items-center gap-1 px-3 py-1 text-sm bg-gray-800 text-gray-300 rounded-full hover:bg-gray-700 hover:text-white hover:scale-110 transition-all duration-300 cursor-pointer"
                    >
                      <Award className="h-3 w-3 text-yellow-400" />
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="h-8 w-8 text-orange-400" />
            <h3 className="text-3xl font-bold text-white">Certifications</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-5 bg-linear-to-br from-orange-900/80 to-amber-900/70 rounded-xl border border-orange-600/50 hover:border-orange-400/90 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/50 backdrop-blur-sm transform hover:-translate-y-2 hover:scale-105 animate-fade-in-up cursor-pointer group"
                style={{ animationDelay: `${(education.length * 150) + (index * 100)}ms` }}
              >
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">
                  {cert.title}
                </h4>
                <p className="text-gray-400 mb-1 group-hover:text-gray-300 transition-colors">
                  {cert.issuer}
                </p>
                <span className="text-sm text-orange-400 group-hover:text-orange-300 transition-colors">
                  {cert.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
