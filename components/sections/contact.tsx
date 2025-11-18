"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section
      id="contact"
      className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-card/10 to-transparent"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-12 text-center fade-in-up">
          <div className="flex items-center justify-center gap-4 mb-4">
            <MessageSquare className="w-10 h-10 text-cyan-400 text-glow-cyan" />
            <h2 className="text-4xl md:text-5xl font-bold">
              Let's Build <span className="gradient-text">Something</span> Together!
            </h2>
          </div>
          <p className="text-muted-foreground text-lg">
            Have a project in mind? Let's collaborate and create something amazing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: Mail,
              title: "Email",
              content: "hafiz.mohsin.dev@example.com",
              link: "mailto:hafiz.mohsin.dev@example.com",
            },
            { icon: Phone, title: "Phone", content: "+92 (315) 000-0000", link: "tel:+923150000000" },
            { icon: MapPin, title: "Location", content: "Pakistan", link: "#" },
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <Card
                key={idx}
                className="p-6 glow-border bg-card/50 text-center hover:bg-card/90 hover:-translate-y-2 transition-all group cursor-pointer"
                style={{
                  animation: `slideUp 0.6s ease-out ${idx * 0.1}s both`,
                }}
              >
                <Icon className="w-8 h-8 mx-auto mb-4 text-accent group-hover:text-accent/80 group-hover:scale-110 transition-all" />
                <h3 className="font-bold mb-2">{item.title}</h3>
                <a href={item.link} className="text-muted-foreground hover:text-accent transition-colors text-sm">
                  {item.content}
                </a>
              </Card>
            )
          })}
        </div>

        {/* Contact Form with enhanced styling */}
        <Card className="p-8 glow-border bg-card/50 hover:bg-card/80 transition-colors fade-in-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="glow-border hover:border-accent/50 focus:border-accent transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="glow-border hover:border-accent/50 focus:border-accent transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project..."
                rows={6}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-md bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring glow-border hover:border-accent/50 transition-colors"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-gradient-to-r from-cyan-500 via-cyan-400 to-magenta-500 hover:from-cyan-400 hover:via-cyan-300 hover:to-magenta-400 text-black font-bold shadow-lg hover:shadow-2xl transition-all duration-300 ease-out hover:-translate-y-1 neon-glow-cyan"
            >
              {submitted ? "Message Sent! ✓" : "Send Message"}
            </Button>
          </form>
        </Card>
      </div>
    </section>
  )
}
