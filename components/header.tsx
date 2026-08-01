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
    <header 
      className={`fixed left-0 z-50 transition-all duration-300 w-full ${
        isScrolled 
          ? "top-4 px-4" 
          : "top-0 bg-transparent text-white"
      }`}
    >
      <div 
        className={`mx-auto flex items-center justify-between transition-all duration-300 ${
          isScrolled 
            ? "max-w-5xl bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md rounded-full shadow-lg border border-border/20 text-zinc-900 dark:text-zinc-50 h-16 px-6" 
            : "w-full text-white h-20 px-4 md:px-6"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 pl-4 md:pl-8">
          <span className={`font-space-grotesk text-2xl font-bold tracking-wider uppercase transition-colors duration-300 ${
            isScrolled ? "text-black" : "text-white"
          }`}>
            kayal<span className="font-space-grotesk lowercase text-[#86efac]">yathra</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/house-boats" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-zinc-700 dark:text-zinc-200" : "text-white/80 hover:text-white"
          }`}>
            Houseboats
          </Link>
          <Link href="/sharing-houseboat" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-zinc-700 dark:text-zinc-200" : "text-white/80 hover:text-white"
          }`}>
            Sharing
          </Link>
          <Link href="/shikara" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-zinc-700 dark:text-zinc-200" : "text-white/80 hover:text-white"
          }`}>
            Shikara
          </Link>
          <Link href="/kayaking" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-zinc-700 dark:text-zinc-200" : "text-white/80 hover:text-white"
          }`}>
            Kayaking
          </Link>
          <Link href="/gallery" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-zinc-700 dark:text-zinc-200" : "text-white/80 hover:text-white"
          }`}>
            Gallery
          </Link>
          <Link href="#contact" className={`transition-colors hover:text-primary ${
            isScrolled ? "text-zinc-700 dark:text-zinc-200" : "text-white/80 hover:text-white"
          }`}>
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="https://wa.me/919747362645" target="_blank" rel="noopener noreferrer">
            <Button className="hidden md:inline-flex bg-[#22c55e] text-white hover:bg-[#16a34a] border-none rounded-full cursor-pointer shadow-sm">
              Book on WhatsApp
            </Button>
          </Link>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden ${
              isScrolled ? "text-zinc-800 hover:bg-zinc-100 dark:text-white dark:hover:bg-zinc-800" : "text-white hover:bg-white/10"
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
            <Button className="w-full bg-[#22c55e] text-white hover:bg-[#16a34a] rounded-full py-5">
              Book on WhatsApp
            </Button>
          </Link>
        </div>
      )}
    </header>
  )
}
