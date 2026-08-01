import Link from "next/link"

export function Footer() {
  return (
    <footer id="contact" className="relative bg-[#1D2B1B] text-white py-16 overflow-hidden border-t-4 border-[#29710A] mt-24">
      {/* Subtle Background Photo Overlay */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-10 pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: `url('/footer-bg-backwaters.jpg')` }}
      />

      {/* Watermark Logo */}
      <div className="absolute -bottom-4 right-10 text-[8vw] font-black text-white/[0.02] tracking-widest pointer-events-none select-none uppercase font-sans">
        KERALA
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-white/10">
          
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-space-grotesk text-2xl font-bold tracking-wider uppercase text-white">
                kayal<span className="text-[#86efac] font-space-grotesk lowercase">yathra</span>
              </span>
            </Link>
            <p className="text-[10px] text-white/50 tracking-wider uppercase">Made for Backwater Lovers 🌴</p>
          </div>

          {/* Contact Details (Centered Floating Pill Style) */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/5 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 shadow-inner">
            <a href="tel:+919747362645" className="text-sm font-serif font-bold text-[#86efac] hover:text-white transition-colors">
              +91 97473 62645
            </a>
            <span className="hidden sm:inline text-white/20">|</span>
            <a href="mailto:ambadyviswas7@gmail.com" className="text-sm text-white/80 hover:text-[#86efac] transition-colors">
              ambadyviswas7@gmail.com
            </a>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="text-xs text-white/60">
              Alappuzha, Kerala
            </span>
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/80 hover:text-primary hover:bg-white hover:border-white transition-all duration-300 transform hover:scale-110">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/80 hover:text-primary hover:bg-white hover:border-white transition-all duration-300 transform hover:scale-110">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Kayalyathra. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
