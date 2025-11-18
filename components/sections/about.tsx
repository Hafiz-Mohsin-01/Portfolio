"use client"

import { Card } from "@/components/ui/card"
import { User } from "lucide-react"

const skills = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "Express",
  "TailwindCSS",
  "Prisma",
  "PostgreSQL",
  "Docker",
  "Git",
]

export default function About() {
  return (
    <section id="about" className="relative w-full py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-12 fade-in-up">
          <div className="flex items-center gap-4 mb-4">
            <User className="w-10 h-10 text-cyan-400 text-glow-cyan" />
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              About <span className="gradient-text">Me</span>
            </h2>
          </div>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-2 space-y-4 slide-in-left">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm Hafiz Mohsin Ali — a dedicated full-stack web developer focused on crafting fast, accessible, and
              maintainable web applications. I turn ideas into production-ready products using modern tools and best
              practices.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With expertise across the entire stack, from responsive user interfaces to scalable backend systems, I
              create digital solutions that users love and businesses depend on. My passion lies in writing clean,
              efficient code and delivering exceptional user experiences.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-6 fade-in-up">Tech Stack</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {skills.map((skill, idx) => (
              <Card
                key={skill}
                className="p-4 text-center neon-glow-cyan bg-black hover:bg-cyan-500/5 card-hover-neon group cursor-pointer relative overflow-hidden"
                style={{
                  animation: `slideUp 0.6s ease-out ${idx * 0.08}s both`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-sm font-medium group-hover:text-cyan-300 transition-colors relative z-10 text-glow-cyan">
                  {skill}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
