import Link from "next/link"
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="relative text-white overflow-hidden rounded-t-[32px] md:rounded-t-[48px] mt-20 border-t border-white/10">
      
      {/* Outer Container */}
      <div className="relative z-10 bg-black/45 backdrop-blur-xl py-20 px-6 md:px-12">
        <div className="container mx-auto max-w-5xl">
          
          {/* Main Grid: Left contacts, Right navs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start pb-16 border-b border-white/10">
            
            {/* Left Content Column: Branding & Contacts */}
            <div className="space-y-6">
              <div className="space-y-2">
                <Link href="/" className="inline-block">
                  <span className="text-2xl font-bold tracking-tight text-white font-sans">
                    kayal<span className="text-[#9cd3ff]">yathra</span>
                  </span>
                </Link>
                <p className="text-[10px] text-white/50 uppercase tracking-widest font-semibold">
                  Made for Backwater Lovers 🌴
                </p>
              </div>

              {/* Contact Links */}
              <div className="flex flex-col gap-4 pt-4">
                <a href="tel:+919747362645" className="group flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors w-max">
                  <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-primary group-hover:border-primary transition-all">
                    <Phone className="h-4 w-4" />
                  </div>
                  <span className="font-semibold tracking-wider font-mono">+91 97473 62645</span>
                </a>
                <a href="mailto:ambadyviswas7@gmail.com" className="group flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors w-max">
                  <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-primary group-hover:border-primary transition-all">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="font-medium tracking-wide">ambadyviswas7@gmail.com</span>
                </a>
                <div className="flex items-center gap-3 text-sm text-white/80 w-max">
                  <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span className="font-medium">Alappuzha, Kerala</span>
                </div>
              </div>
            </div>

            {/* Right Content Column: Navigation Links */}
            <div className="grid grid-cols-2 gap-8 lg:justify-end">
              {/* Column 1 */}
              <div className="space-y-4">
                <div className="text-[11px] font-black uppercase tracking-wider text-[#b0dffb]/60">
                  The Fleet
                </div>
                <div className="flex flex-col gap-3 text-xs font-semibold text-white/70">
                  {[
                    { label: "Houseboats", href: "/house-boats" },
                    { label: "Sharing", href: "/sharing-houseboat" },
                    { label: "Shikara", href: "/shikara" },
                    { label: "Kayaking", href: "/kayaking" }
                  ].map((link, i) => (
                    <Link 
                      key={i} 
                      href={link.href} 
                      className="group flex items-center gap-1 hover:text-white transition-colors w-max"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Column 2 */}
              <div className="space-y-4">
                <div className="text-[11px] font-black uppercase tracking-wider text-[#b0dffb]/60">
                  Company
                </div>
                <div className="flex flex-col gap-3 text-xs font-semibold text-white/70">
                  {[
                    { label: "Gallery", href: "/gallery" },
                    { label: "FAQ", href: "#faq" },
                    { label: "Contact", href: "#contact" }
                  ].map((link, i) => (
                    <Link 
                      key={i} 
                      href={link.href} 
                      className="group flex items-center gap-1 hover:text-white transition-colors w-max"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Branding / Large Animated Letters */}
          <div className="pt-12 space-y-8">
            {/* Big Letters */}
            <div className="flex justify-between items-center w-full select-none font-black text-white/10">
              {["k", "a", "y", "a", "l"].map((letter, idx) => (
                <div key={idx} className="flex-1 text-center group/letter perspective-[1000px]">
                  <div className="text-[11vw] font-black uppercase leading-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/letter:translate-y-[-12px] group-hover/letter:rotate-x-[15deg] group-hover/letter:scale-[1.08] group-hover/letter:text-primary">
                    {letter}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Meta */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-white/50 font-medium">
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <span className="text-white/25">•</span>
                <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              </div>
              <div>
                Copyright © {new Date().getFullYear()} Kayalyathra — Designed by Antigravity
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Absolute Background Image under overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1600&auto=format&fit=crop" 
          alt="Alleppey Backwaters Aerial View" 
          className="w-full h-full object-cover brightness-[0.35]" 
        />
      </div>

    </footer>
  )
}
