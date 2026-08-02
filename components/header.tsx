"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <div 
        className={`mx-auto flex items-center justify-between transition-all duration-300 max-w-5xl backdrop-blur-md rounded-full shadow-sm h-16 px-6 ${
          isScrolled 
            ? "bg-white/95 dark:bg-zinc-950/95 text-zinc-900 dark:text-zinc-50 border border-border/20 shadow-md" 
            : "bg-black/10 dark:bg-zinc-900/10 text-white border border-white/10"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 pl-2">
          <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
            isScrolled ? "text-foreground" : "text-white"
          }`}>
            kayal<span className={isScrolled ? "text-primary" : "text-[#9cd3ff]"}>yathra</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/house-boats" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-foreground/80" : "text-white/80 hover:text-white"
          }`}>
            Houseboats
          </Link>
          <Link href="/sharing-houseboat" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-foreground/80" : "text-white/80 hover:text-white"
          }`}>
            Sharing
          </Link>
          <Link href="/shikara" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-foreground/80" : "text-white/80 hover:text-white"
          }`}>
            Shikara
          </Link>
          <Link href="/kayaking" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-foreground/80" : "text-white/80 hover:text-white"
          }`}>
            Kayaking
          </Link>
          <Link href="/gallery" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-foreground/80" : "text-white/80 hover:text-white"
          }`}>
            Gallery
          </Link>
          <Link href="#contact" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-foreground/80" : "text-white/80 hover:text-white"
          }`}>
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="https://wa.me/919747362645" target="_blank" rel="noopener noreferrer">
            <Button className="hidden md:inline-flex bg-primary text-white hover:bg-primary/95 border-none rounded-full cursor-pointer shadow-md px-6 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95">
              Start Exploring
            </Button>
          </Link>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden ${
              isScrolled ? "text-foreground hover:bg-muted" : "text-white hover:bg-white/10"
            }`}
          >
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-2 mx-4 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md rounded-2xl shadow-xl border border-border/20 p-5 flex flex-col gap-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          <Link href="/house-boats" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary transition-colors py-2 border-b border-border/10">
            Houseboats
          </Link>
          <Link href="/sharing-houseboat" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary transition-colors py-2 border-b border-border/10">
            Sharing
          </Link>
          <Link href="/shikara" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary transition-colors py-2 border-b border-border/10">
            Shikara
          </Link>
          <Link href="/kayaking" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary transition-colors py-2 border-b border-border/10">
            Kayaking
          </Link>
          <Link href="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary transition-colors py-2 border-b border-border/10">
            Gallery
          </Link>
          <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary transition-colors py-2">
            Contact
          </Link>
          <Link href="https://wa.me/919747362645" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="pt-2">
            <Button className="w-full bg-primary text-white hover:bg-primary/95 rounded-full py-5 text-xs font-semibold uppercase tracking-wider">
              Start Exploring
            </Button>
          </Link>
        </div>
      )}
    </header>
  )
}
