"use client"

import Link from "next/link"
import { Globe } from "lucide-react"
import { useEffect, useState } from "react"

export function Header() {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // Scrolling down - hide header
        setIsVisible(false)
      } else {
        // Scrolling up - show header
        setIsVisible(true)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 w-full border-b border-border bg-primary text-primary-foreground transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link 
          href="/" 
          className="flex items-center gap-3 transition-opacity hover:opacity-80"
        >
          <Globe className="h-8 w-8" />
          <span className="text-xl font-semibold tracking-tight">
            Nações Unidas
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link 
            href="/paises" 
            className="text-sm font-medium transition-colors hover:text-accent"
          >
            Países
          </Link>
          <a 
            href="https://news.un.org/pt/" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-colors hover:text-accent"
          >
            Contato
          </a>
          <Link 
            href="/login" 
            className="rounded-md bg-primary-foreground/10 px-4 py-2 text-sm font-medium transition-colors hover:bg-primary-foreground/20"
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  )
}
