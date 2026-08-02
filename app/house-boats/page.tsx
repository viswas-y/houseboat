import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Clock, Users, ArrowLeft, ShieldCheck, Coffee, Wind, Utensils } from "lucide-react"

export default function HouseBoatsPage() {
  return (
    <div className="flex-1 bg-background text-foreground">
      {/* Banner / Header */}
      <div className="relative pt-32 pb-20 bg-muted/30 border-b border-border overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1593693397690-362bc1788bc5?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center -z-10" />
        <div className="container mx-auto px-4 md:px-6 space-y-4">
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">Private Houseboats</h1>
          <p className="text-muted-foreground text-lg max-w-2xl font-light">
            Luxury, deluxe, and premium houseboat packages offering the ultimate private cruise and stay through Vembanad Lake.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Visual Showcase */}
            <div className="relative h-[400px] rounded-[24px] overflow-hidden shadow-md border border-border">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1200&auto=format&fit=crop')` }}
              />
              <div className="absolute bottom-4 right-4 bg-background/95 backdrop-blur-md px-4 py-2 rounded-full border border-border text-xs font-semibold text-primary">
                Verified Fleet Image
              </div>
            </div>

            {/* Overview */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-bold">About the Private Houseboat Experience</h2>
              <p className="text-muted-foreground leading-relaxed text-base font-light font-sans">
                Rent a private floating villa complete with a skilled captain, assistant crew, and a personal chef. 
                Cruising silently through lake networks, you will stop to see local fishing nets, watch the sunset, and anchor at night in peaceful bays.
              </p>
            </div>

            {/* Inclusions */}
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold">What's Included</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "All Meals Included", desc: "Welcome drinks, traditional lunch, tea/snacks, dinner, and breakfast.", icon: Utensils },
                  { title: "Fully Air Conditioned", desc: "Enjoy cozy, AC bedrooms to retreat from the afternoon heat.", icon: Wind },
                  { title: "Traditional Welcome", desc: "Greeted with fresh tender coconut water upon boarding.", icon: Coffee },
                  { title: "Safety Assured", desc: "Lifesaving jackets, first-aid kits, and fully certified crew onboard.", icon: ShieldCheck }
                ].map((inc, i) => (
                  <div key={i} className="flex gap-3 p-4 rounded-[20px] border border-border/45 bg-white dark:bg-zinc-900">
                    <inc.icon className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{inc.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{inc.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Package Tiers */}
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold">Available Package Tiers</h3>
              <div className="space-y-4">
                {[
                  { title: "Deluxe Houseboat", price: "₹12,000 / Night", details: "AC operates in bedrooms from 9:00 PM to 6:00 AM. Classic Kerala cuisine. Standard amenities." },
                  { title: "Premium Houseboat", price: "₹16,000 / Night", details: "AC operates in bedrooms from check-in to check-out. Enhanced menu selections including seafood varieties. Premium lounge." },
                  { title: "Luxury Glass Houseboat", price: "₹24,000 / Night", details: "24-hour full cabin AC. Floor-to-ceiling glass wall design for panoramic vistas. Private deck jacuzzi, candle-lit dinner." }
                ].map((tier, i) => (
                  <div key={i} className="p-6 rounded-[24px] border border-border bg-white dark:bg-zinc-900 flex flex-col sm:flex-row justify-between sm:items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
                    <div>
                      <h4 className="font-serif text-xl font-bold text-foreground">{tier.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1 max-w-md">{tier.details}</p>
                    </div>
                    <div className="text-left sm:text-right shrink-0 border-t sm:border-t-0 pt-4 sm:pt-0 border-border/40">
                      <p className="text-xs text-muted-foreground">Starting from</p>
                      <p className="font-serif text-2xl font-bold text-primary">{tier.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sticky Booking Widget */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 border border-border bg-white dark:bg-zinc-900 rounded-[24px] p-6 shadow-sm space-y-6">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Verified Operator Booking</span>
                <h3 className="text-2xl font-serif font-bold text-foreground mt-1">Book Your Houseboat</h3>
                <p className="text-xs text-muted-foreground mt-1">No upfront card details required. Directly book with the captain via WhatsApp.</p>
              </div>

              <div className="space-y-4 pt-2">
                <Link href="https://wa.me/919747362645" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full text-xs h-12 bg-primary text-white hover:bg-primary/95 transition-all shadow-md rounded-full uppercase tracking-wider font-semibold cursor-pointer">
                    Book on WhatsApp
                  </Button>
                </Link>
                
                <div className="text-center">
                  <span className="text-xs text-muted-foreground">or call us directly at</span>
                  <p className="font-serif font-bold text-foreground text-sm mt-0.5">+91 97473 62645</p>
                </div>
              </div>

              <div className="border-t border-border/40 pt-4 space-y-3">
                <div className="flex gap-2 text-xs text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary shrink-0" />
                  <span>Check-in: 12:00 PM | Checkout: 9:00 AM</span>
                </div>
                <div className="flex gap-2 text-xs text-muted-foreground">
                  <Users className="h-4 w-4 text-primary shrink-0" />
                  <span>1 to 5 Bedrooms available</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
