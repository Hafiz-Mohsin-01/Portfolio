"use client"

import { useState } from "react"
import { Menu, X, Home, User, Briefcase, Layout, Mail } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    setIsOpen(false)
    if (id === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      const element = document.querySelector(id)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  const navItems = [
    { label: "Home", href: "#", icon: Home },
    { label: "About", href: "#about", icon: User },
    { label: "Services", href: "#services", icon: Briefcase },
    { label: "Portfolio", href: "#portfolio", icon: Layout },
    { label: "Contact", href: "#contact", icon: Mail },
  ]

  return (
    <nav className="fixed top-0 z-50 w-full backdrop-blur-md bg-black/80 border-b border-cyan-500/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => scrollToSection("#")}
            className="text-2xl font-bold gradient-text hover:glow-text transition-all duration-300 hover:scale-110"
          >
            HMA
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="flex items-center gap-2 text-silver hover:text-cyan-400 transition-all duration-300 ease-out relative group"
                >
                  {Icon && (
                    <Icon
                      size={18}
                      className="group-hover:text-cyan-400 group-hover:drop-shadow-lg group-hover:scale-125 transition-all duration-300 ease-out"
                    />
                  )}
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-magenta-500 group-hover:w-full transition-all duration-300 ease-out" />
                </button>
              )
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-card/80 rounded-lg transition-all duration-300 ease-out text-cyan-400 hover:text-cyan-300 hover:scale-110"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 animate-fadeInUp">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="w-full text-left flex items-center gap-2 px-4 py-2 text-silver hover:text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-all duration-300 ease-out group"
                >
                  {Icon && (
                    <Icon
                      size={18}
                      className="group-hover:text-cyan-400 group-hover:scale-125 transition-all duration-300 ease-out"
                    />
                  )}
                  {item.label}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </nav>
  )
}
