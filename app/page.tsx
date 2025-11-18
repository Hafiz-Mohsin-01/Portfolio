'use client'

import { useEffect, useState } from 'react'
import { ChevronUp } from 'lucide-react'
import AnimatedBackground from '@/components/animated-background'
import Navbar from '@/components/navbar'
import Hero from '@/components/sections/hero'
import About from '@/components/sections/about'
import Services from '@/components/sections/services'
import Portfolio from '@/components/sections/portfolio'
import Contact from '@/components/sections/contact'
import Footer from '@/components/footer'

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <>
      <AnimatedBackground />

      <main className="relative w-full min-h-screen overflow-x-hidden bg-black">
        <div className="relative z-20">
          <Navbar />
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Contact />
          <Footer />
        </div>

        <a
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
          className={`whatsapp-float ${showScrollTop ? 'visible' : 'hidden'}`}
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.782 1.176l-.341.197-3.522-.923.942 3.447-.235.374a9.86 9.86 0 001.51 5.694c.85 1.395 2.189 2.693 3.905 3.431 1.122.516 2.26.792 3.339.793a9.87 9.87 0 005.516-1.715l.335-.214 3.587.942-.971-3.551.231-.369a9.9 9.9 0 00.885-5.128c-.115-5.335-4.27-9.66-9.577-9.66" />
          </svg>
        </a>

        <button
          className={`scroll-to-top ${showScrollTop ? 'visible' : 'hidden'}`}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <ChevronUp size={24} />
        </button>
      </main>
    </>
  )
}
