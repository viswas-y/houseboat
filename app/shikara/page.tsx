import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Clock, MapPin, Anchor } from "lucide-react"

export default function ShikaraPage() {
  return (
    <div className="flex-1 bg-background text-foreground">
      <div className="relative pt-32 pb-20 bg-muted/20 border-b border-border overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center -z-10" />
        <div className="container mx-auto px-4 md:px-6 space-y-4">
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">Shikara Ride day-tours</h1>
          <p className="text-muted-foreground text-lg max-w-2xl font-light font-sans">
            Traditional roofed wooden boats that navigate where larger houseboats cannot. Best for close-up views of village life.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="aspect-[16/9] bg-muted/50 rounded-[24px] overflow-hidden border border-border">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop')` }}
              />
            </div>
            <div className="space-y-4">
              <h2 className="font-serif text-3xl font-bold">The Authentic Village Vibe</h2>
              <p className="text-muted-foreground leading-relaxed font-light">
                Shikaras are open on all sides and fitted with comfortable seating layouts (often couches or cushions). Because they have a shallow draft, your captain can take you into tiny village canals where you can observe toddy tapping, coir making, and everyday village life up close.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="sticky top-24 border border-border bg-white dark:bg-zinc-900 rounded-[24px] p-6 shadow-sm space-y-6">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Hourly Day Trips</span>
                <h3 className="text-2xl font-serif font-bold text-foreground mt-1">Book Shikara Ride</h3>
                <p className="text-xs text-muted-foreground mt-1">Starting from ₹1,500 / hour (minimum 3 hours recommended).</p>
              </div>
              <Link href="https://wa.me/919747362645" target="_blank" rel="noopener noreferrer" className="block w-full">
                <Button className="w-full text-xs h-12 bg-primary text-white hover:bg-primary/95 transition-all shadow-md rounded-full uppercase tracking-wider font-semibold cursor-pointer">
                  Book on WhatsApp
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
