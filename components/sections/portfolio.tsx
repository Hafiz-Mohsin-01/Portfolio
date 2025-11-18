"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Layout } from 'lucide-react'

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration and inventory management.",
    tech: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    image: "/ecommerce-dashboard.jpg",
    links: { live: "#", github: "#" },
  },
  {
    title: "SaaS Analytics Dashboard",
    description: "Real-time analytics dashboard with data visualization and user management.",
    tech: ["React", "Node.js", "MongoDB", "Chart.js"],
    image: "/analytics-dashboard.png",
    links: { live: "#", github: "#" },
  },
  {
    title: "Project Management Tool",
    description: "Collaborative project management application with real-time updates.",
    tech: ["Next.js", "WebSocket", "Prisma", "PostgreSQL"],
    image: "/project-management-app.jpg",
    links: { live: "#", github: "#" },
  },
  {
    title: "AI Content Generator",
    description: "AI-powered content generation tool with multiple templates and export options.",
    tech: ["Next.js", "OpenAI API", "TailwindCSS", "Vercel"],
    image: "/ai-content-generator.jpg",
    links: { live: "#", github: "#" },
  },
  {
    title: "Social Media Analytics",
    description: "Track and analyze social media metrics across multiple platforms.",
    tech: ["React", "Express", "Redis", "PostgreSQL"],
    image: "/social-media-analytics.jpg",
    links: { live: "#", github: "#" },
  },
  {
    title: "Video Streaming Platform",
    description: "Scalable video streaming platform with adaptive bitrate and recommendations.",
    tech: ["Next.js", "Node.js", "AWS", "PostgreSQL"],
    image: "/video-streaming.jpg",
    links: { live: "#", github: "#" },
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative w-full py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-12 fade-in-up">
          <div className="flex items-center gap-4 mb-4">
            <Layout className="w-10 h-10 text-cyan-400 text-glow-cyan" />
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              Selected <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-magenta-500 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Card
              key={i}
              className="overflow-hidden glow-border bg-card/50 group card-hover"
              style={{
                animation: `slideUp 0.6s ease-out ${i * 0.08}s both`,
              }}
            >
              {/* Project Image with overlay */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out"
                  style={{
                    animation: `scaleIn 0.8s ease-out ${i * 0.08}s both`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="flex gap-3">
                    <a
                      href={project.links.live}
                      className="p-2 bg-accent hover:bg-accent/90 rounded-lg transition-all duration-300 hover:scale-110"
                      title="View Live"
                    >
                      <ExternalLink size={18} className="text-accent-foreground transition-transform duration-300" />
                    </a>
                    <a
                      href={project.links.github}
                      className="p-2 bg-accent hover:bg-accent/90 rounded-lg transition-all duration-300 hover:scale-110"
                      title="View Code"
                    >
                      <Github size={18} className="text-accent-foreground transition-transform duration-300" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-4 group-hover:bg-card/80 transition-colors duration-300">
                <h3 className="text-lg font-bold mb-2 transition-colors duration-300">{project.title}</h3>
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-accent/20 text-accent hover:bg-accent/30 transition-colors duration-300 cursor-default"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
