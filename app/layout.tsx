import type React from "react"
import type { Metadata } from "next"
import { Outfit } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Hafiz Mohsin Ali - Full-Stack Web Developer",
  description:
    "Building fast, scalable web experiences — from pixel to production. Full-stack developer specializing in React, Next.js, and modern web technologies.",
  generator: "v0.app",
  keywords: ["developer", "full-stack", "next.js", "react", "web development"],
  openGraph: {
    title: "Hafiz Mohsin Ali - Full-Stack Web Developer",
    description: "Building fast, scalable web experiences — from pixel to production.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hafiz Mohsin Ali - Full-Stack Web Developer",
    description: "Building fast, scalable web experiences.",
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#000000" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${outfit.className} bg-background text-foreground antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
