import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function KayakingPage() {
  return (
    <div className="flex-1 bg-background text-foreground">
      <div className="relative py-24 bg-muted/30 border-b border-border overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center -z-10" />
        <div className="container mx-auto px-4 md:px-6 space-y-4">
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">Kayaking Tours</h1>
          <p className="text-muted-foreground text-lg max-w-2xl font-light font-sans">
            Get up close and personal with nature. Paddle through narrow canals under the shade of coconut palms.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="aspect-[16/9] bg-muted/50 rounded-3xl overflow-hidden border border-border">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop')` }}
              />
            </div>
            <div className="space-y-4">
              <h2 className="font-serif text-3xl font-bold">Quiet Canal Exploration</h2>
              <p className="text-muted-foreground leading-relaxed font-light">
                Our guided kayaking tours are designed for everyone, including beginners. Led by certified instructors, you will navigate through tiny channels too narrow for motorboats, giving you a quiet, immersive view of birds, water lilies, and local backwater life.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="sticky top-24 border border-border/80 rounded-3xl p-6 bg-muted/10 backdrop-blur-md shadow-sm space-y-6">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Eco Adventure</span>
                <h3 className="text-2xl font-serif font-bold text-foreground mt-1">Book Kayak Tour</h3>
                <p className="text-xs text-muted-foreground mt-1">Starting from ₹999 / person (includes gear, guide, and safety briefing).</p>
              </div>
              <Button className="w-full text-base h-12 bg-primary text-white hover:bg-primary/95 transition-all shadow-md">
                Book on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
