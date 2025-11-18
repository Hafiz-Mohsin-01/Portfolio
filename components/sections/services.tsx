"use client"

import { Card } from "@/components/ui/card"
import { Code2, Database, Zap, Palette, Rocket, Shield, Briefcase } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "Web Application Development",
    description: "React, Next.js applications built for performance and scalability.",
  },
  {
    icon: Database,
    title: "Backend & API Design",
    description: "Node.js, Express, and GraphQL/REST APIs that power modern applications.",
  },
  {
    icon: Palette,
    title: "UI/UX Implementation",
    description: "Beautiful, accessible interfaces using TailwindCSS and component libraries.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Lightning-fast load times and smooth user experiences.",
  },
  {
    icon: Rocket,
    title: "Deployment & DevOps",
    description: "Vercel, Docker, CI/CD pipelines for seamless deployments.",
  },
  {
    icon: Shield,
    title: "Maintenance & Consulting",
    description: "Ongoing support and technical guidance for your projects.",
  },
]

export default function Services() {
  return (
    <section id="services" className="relative w-full py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-12 fade-in-up">
          <div className="flex items-center gap-4 mb-4">
            <Briefcase className="w-10 h-10 text-cyan-400 text-glow-cyan icon-hover-neon" />
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              What I <span className="gradient-text-secondary">Offer</span>
            </h2>
          </div>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Card
                key={i}
                className="p-6 neon-glow-cyan bg-black hover:bg-cyan-500/5 card-hover-neon group relative overflow-hidden"
                style={{
                  animation: `slideUp 0.6s ease-out ${i * 0.1}s both`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-magenta-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Icon className="w-12 h-12 mb-4 text-cyan-400 group-hover:text-cyan-300 group-hover:scale-125 transition-all duration-500 ease-out cubic-bezier(0.34, 1.56, 0.64, 1) relative z-10 text-glow-cyan transform group-hover:rotate-6" />
                <h3 className="text-xl font-bold mb-3 relative z-10 transition-colors duration-300">{service.title}</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300 relative z-10">
                  {service.description}
                </p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
