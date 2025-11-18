"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Twitter, Mail, Download } from 'lucide-react'

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const setCanvasSize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    setCanvasSize()
    window.addEventListener("resize", setCanvasSize)

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      alpha: number
    }> = []

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 0.8,
        alpha: Math.random() * 0.7 + 0.3,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = "rgba(0, 200, 255, 0.3)"

      particles.forEach((particle, i) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        ctx.globalAlpha = particle.alpha
        ctx.fillRect(particle.x, particle.y, particle.size, particle.size)

        particles.forEach((otherParticle, j) => {
          if (i < j) {
            const dx = particle.x - otherParticle.x
            const dy = particle.y - otherParticle.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < 180) {
              ctx.globalAlpha = (1 - distance / 180) * 0.4
              ctx.strokeStyle = "rgb(0, 200, 255)"
              ctx.lineWidth = 2.5
              ctx.beginPath()
              ctx.moveTo(particle.x, particle.y)
              ctx.lineTo(otherParticle.x, otherParticle.y)
              ctx.stroke()
            }
          }
        })
      })

      ctx.globalAlpha = 1
      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasSize)
    }
  }, [])

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="fade-in-up space-y-8">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold mb-4 text-balance slide-in-left">
                Hafiz <span className="gradient-text chroma-shift">Mohsin Ali</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-light slide-in-right">
                Full-Stack Web Developer
              </p>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl slide-up">
              Building fast, scalable web experiences — from pixel to production. Specializing in modern web
              technologies and delivering exceptional user experiences.
            </p>

            <div className="flex gap-4 flex-wrap slide-up">
              <Button
                variant="outline"
                size="icon"
                className="neon-glow-cyan bg-transparent hover:bg-cyan-500/10 icon-hover-neon"
                asChild
              >
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" title="GitHub">
                  <Github size={20} />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="neon-glow-cyan bg-transparent hover:bg-cyan-500/10 icon-hover-neon"
                asChild
              >
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                  <Linkedin size={20} />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="neon-glow-cyan bg-transparent hover:bg-cyan-500/10 icon-hover-neon"
                asChild
              >
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter">
                  <Twitter size={20} />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="neon-glow-cyan bg-transparent hover:bg-cyan-500/10 icon-hover-neon"
                asChild
              >
                <a href="mailto:hafiz.mohsin.dev@example.com" title="Email">
                  <Mail size={20} />
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-4 slide-up">
              <Button size="lg" className="btn-neon text-cyan-100 hover:text-white font-semibold" asChild>
                <a href="#contact">Get In Touch</a>
              </Button>
              <Button size="lg" className="btn-neon text-cyan-100 hover:text-white font-semibold" asChild>
                <a href="/resume.pdf" download>
                  <Download size={18} className="mr-2" />
                  View Resume
                </a>
              </Button>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center">
            <div className="neon-glow-cyan orbit-pulse p-8 rounded-xl glass-effect max-w-sm hover:glass-effect-heavy group cursor-pointer rotate-in">
              <pre className="text-sm text-muted-foreground font-mono overflow-x-auto">
                <code>{`const buildAwesome = () => {
  return {
    fast: true,
    scalable: true,
    accessible: true,
    modern: true,
    cyberpunk: true
  }
}`}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
