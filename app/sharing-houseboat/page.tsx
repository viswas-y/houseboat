import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Anchor, ShieldCheck, Clock, Users, ArrowLeft, Star, Coffee, Wind, Utensils } from "lucide-react"

export default function SharingHouseboatPage() {
  return (
    <div className="flex-1 bg-background text-foreground">
      {/* Banner / Header */}
      <div className="relative py-24 bg-muted/30 border-b border-border overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1582555172866-f73bb12a2ab4?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center -z-10" />
        <div className="container mx-auto px-4 md:px-6 space-y-4">
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">Sharing Houseboats</h1>
          <p className="text-muted-foreground text-lg max-w-2xl font-light">
            Luxury backwater stays made affordable. Book a private double room in a premium shared houseboat.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Visual Showcase */}
            <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-md border border-border">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1582555172866-f73bb12a2ab4?q=80&w=1200&auto=format&fit=crop')` }}
              />
            </div>

            {/* Overview */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-bold">About the Shared Cabin Experience</h2>
              <p className="text-muted-foreground leading-relaxed text-base font-light font-sans">
                Get the full houseboat experience on a budget. You book a private deluxe bedroom with an attached bathroom, while sharing the spacious upper deck, dining area, and standard cruise schedule with a few other travelers.
              </p>
            </div>

            {/* Pricing details */}
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold">Rates & Bed Options</h3>
              <div className="p-6 rounded-2xl border border-border bg-background flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h4 className="font-serif text-xl font-bold text-foreground">Double Sharing Cabin</h4>
                  <p className="text-sm text-muted-foreground mt-1 max-w-md">Accommodates 2 adults. En-suite bathroom, queen bed, air conditioning, and complete meal plan included.</p>
                </div>
                <div className="shrink-0 border-t sm:border-t-0 pt-4 sm:pt-0 border-border/40">
                  <p className="text-xs text-muted-foreground">Starting from</p>
                  <p className="font-serif text-2xl font-bold text-primary">₹3,500 / Person</p>
                </div>
              </div>
            </div>

          </div>

          {/* Booking Widget */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 border border-border/80 rounded-3xl p-6 bg-muted/10 backdrop-blur-md shadow-sm space-y-6">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Shared Cruise Option</span>
                <h3 className="text-2xl font-serif font-bold text-foreground mt-1">Book Shared Room</h3>
                <p className="text-xs text-muted-foreground mt-1">Easily book your cabin directly via WhatsApp message.</p>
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
