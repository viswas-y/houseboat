"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ShieldCheck, MapPin, Clock, Users, Anchor, ChevronRight, HelpCircle, ChevronDown, ChevronUp } from "lucide-react"

export default function Home() {
  const [activeTiers, setActiveTiers] = useState<Record<number, number>>({
    0: 2, // Luxury for Private Houseboats
    1: 1, // Double for Sharing Houseboats
    2: 1, // 2 Hours for Shikara Rides
    3: 0, // Sunrise for Kayaking Tours
    4: 1, // 30 Mins for Speedboat Tours
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col bg-background text-foreground min-h-screen">
      {/* Static Hero Section */}
      <section className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1600&auto=format&fit=crop')`,
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 z-10" />

        {/* Content */}
        <div className="container mx-auto px-4 md:px-6 text-center relative z-20 max-w-3xl flex flex-col items-center justify-center space-y-6">
          <p className="text-white/90 text-sm md:text-base max-w-xl mx-auto font-medium leading-relaxed drop-shadow-sm">
            A premium houseboat website helping users book luxury backwater stays, shikara sunset cruises, and village kayaking tours in Alappuzha.
          </p>
          <h1 className="font-sans text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight drop-shadow-md">
            Explore the world <br /> with us
          </h1>
          <div className="pt-4">
            <Link href="https://wa.me/919747362645" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="px-10 h-14 text-base font-semibold bg-[#22c55e] text-white hover:bg-[#16a34a] shadow-lg rounded-full transition-all duration-300 transform hover:scale-105 cursor-pointer">
                Book Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Explore Experiences - Premium Editorial Cards */}
      <section className="py-28 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">
                Choose Your <span className="text-primary italic">Backwater Vessel</span>
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Every boat is privately operated, fully certified, and curated for absolute comfort and unforgettable vistas.
              </p>
            </div>
            <Link href="/gallery">
              <Button variant="ghost" className="group font-medium text-primary hover:text-primary/80">
                View Full Gallery <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Private Houseboats",
                desc: "The ultimate luxury. Overnight stays through scenic lakes with a private captain and personal chef serving authentic Kerala cuisine.",
                tag: "Deluxe, Premium & Luxury Tiers",
                image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=800&auto=format&fit=crop",
                href: "/house-boats",
                metricLabel: "Luxury & Comfort Scale",
                tiers: [
                  { name: "Deluxe", price: "₹12,000 / night", rating: 65 },
                  { name: "Premium", price: "₹15,000 / night", rating: 80 },
                  { name: "Luxury", price: "₹18,000 / night", rating: 90 },
                  { name: "Ultra Lux", price: "₹25,000 / night", rating: 100 }
                ]
              },
              {
                title: "Sharing Houseboats",
                desc: "An affordable luxury experience. Book a private double bedroom within a shared premium houseboat. Shared dining, private retreat.",
                tag: "Budget-Friendly Luxury",
                image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab4?q=80&w=800&auto=format&fit=crop",
                href: "/sharing-houseboat",
                metricLabel: "Value & Space Index",
                tiers: [
                  { name: "Single", price: "₹3,500 / night", rating: 50 },
                  { name: "Double", price: "₹6,000 / night", rating: 75 },
                  { name: "Triple", price: "₹8,500 / night", rating: 90 },
                  { name: "Family", price: "₹11,000 / night", rating: 95 }
                ]
              },
              {
                title: "Shikara Rides",
                desc: "Traditional open-air wooden boats. Ideal for exploring narrower canals and villages during the golden hours of the day.",
                tag: "Best for Village Tours",
                image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop",
                href: "/shikara",
                metricLabel: "Backwater Access Factor",
                tiers: [
                  { name: "1 Hour", price: "₹1,500 / hour", rating: 40 },
                  { name: "2 Hours", price: "₹2,800 / tour", rating: 70 },
                  { name: "3 Hours", price: "₹3,900 / tour", rating: 85 },
                  { name: "Half Day", price: "₹6,000 / tour", rating: 95 }
                ]
              },
              {
                title: "Kayaking Tours",
                desc: "Paddle your way through narrow, quiet canals that big boats can't reach. Immerse yourself in local life at a peaceful pace.",
                tag: "Eco-Adventure",
                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop",
                href: "/kayaking",
                metricLabel: "Adventure & Fitness Scale",
                tiers: [
                  { name: "Sunrise", price: "₹999 / person", rating: 85 },
                  { name: "Sunset", price: "₹1,200 / person", rating: 90 },
                  { name: "Canal Tour", price: "₹1,500 / person", rating: 75 },
                  { name: "Full Day", price: "₹2,500 / person", rating: 98 }
                ]
              }
            ].map((item, idx) => {
              const currentTierIdx = activeTiers[idx] ?? 0;
              const currentTier = item.tiers[currentTierIdx];
              return (
                <Card key={idx} className="group overflow-hidden rounded-[16px] sm:rounded-[24px] border border-border/40 bg-white dark:bg-zinc-900 p-2.5 sm:p-4 hover:shadow-xl transition-all duration-500 flex flex-col justify-between">
                  <div>
                    {/* Image container inside the card with padding */}
                    <div className="relative aspect-[16/9] overflow-hidden rounded-lg sm:rounded-xl mb-2 sm:mb-3.5 shadow-sm">
                      <div 
                        className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url(${item.image})` }}
                      />
                      <div className="absolute top-2 left-2 bg-background/90 backdrop-blur-sm text-[8px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full text-secondary">
                        {item.tag}
                      </div>
                    </div>

                    {/* Title & Info icon */}
                    <div className="flex items-center justify-between mb-1.5">
                      <h3 className="font-serif text-sm sm:text-lg md:text-xl font-bold text-foreground leading-tight line-clamp-1">{item.title}</h3>
                      <HelpCircle className="h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 text-muted-foreground/60 hover:text-primary transition-colors cursor-pointer" />
                    </div>

                    {/* Description (Hidden on mobile for neater card size) */}
                    <p className="hidden sm:block text-muted-foreground text-xs leading-relaxed mb-4 line-clamp-2">{item.desc}</p>

                    {/* Pill selectors */}
                    <div className="flex flex-wrap gap-1 mb-3 sm:mb-5">
                      {item.tiers.map((tier, tIdx) => {
                        const isActive = currentTierIdx === tIdx;
                        return (
                          <button
                            key={tIdx}
                            onClick={() => setActiveTiers(prev => ({ ...prev, [idx]: tIdx }))}
                            className={`text-[9px] sm:text-[11px] font-semibold px-2 py-0.5 sm:px-3.5 sm:py-1.5 rounded-full transition-all cursor-pointer ${
                              isActive 
                                ? "bg-[#22c55e] text-white shadow-sm" 
                                : "bg-muted/10 border border-border/40 text-muted-foreground hover:bg-muted/20"
                            }`}
                          >
                            {tier.name}
                          </button>
                        );
                      })}
                    </div>

                    {/* Progress Bar (Progression globale style) */}
                    <div className="space-y-1 mb-3 sm:mb-5">
                      <div className="flex justify-between items-center text-[9px] sm:text-[11px] font-semibold text-foreground/80">
                        <span>{item.metricLabel}</span>
                      </div>
                      <div className="relative w-full h-7 sm:h-9 bg-zinc-100 dark:bg-zinc-800/80 rounded-full p-0.5 sm:p-1 flex items-center">
                        {/* Striped Green progress fill */}
                        <div 
                          className="h-full rounded-full transition-all duration-500 relative flex items-center"
                          style={{ 
                            width: `${currentTier.rating}%`,
                            background: "repeating-linear-gradient(45deg, #22c55e, #22c55e 8px, #16a34a 8px, #16a34a 16px)",
                            minWidth: "1.75rem"
                          }}
                        >
                          {/* White circle handle */}
                          <div className="w-4 h-4 sm:w-6 sm:h-6 bg-white rounded-full shadow-md absolute right-0.5 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none" />
                        </div>
                        {/* Percentage label on the right */}
                        <span className="absolute right-2 sm:right-3.5 text-[9px] sm:text-[11px] font-bold text-foreground">
                          {currentTier.rating} %
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Details & Button */}
                  <div className="pt-2 sm:pt-3 flex items-center justify-between border-t border-border/30 mt-auto">
                    <div>
                      <p className="text-[8px] sm:text-[9px] uppercase tracking-wider text-muted-foreground font-semibold">Starting from</p>
                      <p className="font-serif font-bold text-primary text-xs sm:text-base md:text-lg transition-all duration-300">
                        {currentTier.price}
                      </p>
                    </div>
                    <Link href={item.href}>
                      <Button variant="outline" size="sm" className="group/btn border-primary/30 text-primary hover:bg-primary hover:text-white transition-all rounded-full px-2.5 py-2 sm:px-4 sm:py-3.5 text-[9px] sm:text-xs">
                        Details <ChevronRight className="h-3 w-3 ml-1 transition-transform group-hover/btn:translate-x-0.5" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-background border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
              visual stories
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Reflections of <span className="text-primary italic font-normal">Alleppey</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
              A collection of moments captured along the peaceful lagoons, canals, and coconut groves of Kerala.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              {
                src: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=600&auto=format&fit=crop",
                alt: "Luxury Houseboat",
                span: "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto"
              },
              {
                src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600&auto=format&fit=crop",
                alt: "Sunset Shikara Cruise",
                span: "col-span-1 aspect-square"
              },
              {
                src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop",
                alt: "Kayaking through canals",
                span: "col-span-1 aspect-square"
              },
              {
                src: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab4?q=80&w=600&auto=format&fit=crop",
                alt: "Premium Shared Cabins",
                span: "col-span-2 aspect-[2/1]"
              }
            ].map((img, idx) => (
              <div 
                key={idx} 
                className={`relative overflow-hidden rounded-2xl group shadow-sm border border-border/20 ${img.span}`}
              >
                <div 
                  className="w-full h-full min-h-[160px] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${img.src})` }}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 z-10">
                  <p className="text-white text-xs font-semibold drop-shadow-sm">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-muted/30 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
              kerala backwaters
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-foreground">
              A Glimpse of the <span className="text-primary italic font-normal">Lagoon Journey</span>
            </h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Take a drone tour across Vembanad Lake and watch our traditional vessels set sail.
            </p>
          </div>

          {/* Video Player */}
          <div className="relative aspect-video rounded-[24px] overflow-hidden shadow-2xl border border-border bg-black group">
            <video 
              className="w-full h-full object-cover" 
              controls 
              preload="metadata"
              poster="https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1200&auto=format&fit=crop"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-thick-palm-trees-on-a-river-bank-42354-large.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Client Reviews Section */}
      <section className="py-20 bg-background border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
              guest diaries
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-foreground">
              What Our <span className="text-primary italic font-normal">Guests Say</span>
            </h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Honest reviews from travelers who experienced Alappuzha with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Emily Watson",
                location: "United Kingdom",
                rating: 5,
                review: "We booked a private 3-bedroom houseboat for our family. The chef served the most delicious traditional meals, and the sunset cruise on Vembanad Lake was magical.",
                date: "July 2026",
                avatar: "EW"
              },
              {
                name: "Rajesh Kumar",
                location: "Mumbai, India",
                rating: 5,
                review: "Outstanding service. The Shikara ride through the narrow canals gave us a real look at village life. Highly recommended for couples seeking quiet romantic tours.",
                date: "June 2026",
                avatar: "RK"
              },
              {
                name: "Sarah & David",
                location: "Germany",
                rating: 5,
                review: "The sunrise kayaking tour was an unforgettable eco-adventure. Paddling through peaceful canals with local guides was the highlight of our Kerala trip.",
                date: "May 2026",
                avatar: "SD"
              }
            ].map((rev, i) => (
              <Card key={i} className="bg-muted/15 border border-border/40 p-6 rounded-[20px] shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current text-[#eab308]" />
                    ))}
                  </div>
                    <span className="text-[10px] text-muted-foreground">{rev.date}</span>
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed italic">"{rev.review}"</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-border/30 mt-6">
                  <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-xs">
                    {rev.avatar}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground leading-tight">{rev.name}</h4>
                    <p className="text-[10px] text-muted-foreground">{rev.location}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Book With Us - Editorial Banner */}
      <section className="py-24 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Block */}
            <div className="space-y-8">
              <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-foreground">
                Authentic journeys, <br/>
                <span className="text-secondary italic font-normal">transparent local prices</span>.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                By booking directly through Alappuzha Backwater Experiences, you support local captains and boat owners. We guarantee middleman-free pricing and fully verified safety credentials.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {[
                  { title: "Direct Captain Rates", desc: "No booking fees or commissions. Every rupee goes directly to the boat operator." },
                  { title: "Strict Safety Audits", desc: "Every boat carries full life jackets, qualified crew, and verified licensing." },
                  { title: "Flexible Bookings", desc: "Need custom itineraries? We customize every cruise to match your style." },
                  { title: "Local Captains", desc: "Navigate the quiet, secret channels that big tours always miss." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-3">
                    <ShieldCheck className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif font-bold text-foreground">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Block: Image with Floating Card */}
            <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-border">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1605300227189-98013f9c6d36?q=80&w=1200&auto=format&fit=crop')` }}
              />
              <div className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur-md p-6 rounded-2xl border border-border shadow-lg max-w-sm">
                <div className="flex items-center gap-1 text-[#eab308] mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                  <span className="ml-2 text-xs font-bold text-foreground">4.9/5 Rating</span>
                </div>
                <p className="text-xs text-muted-foreground italic leading-relaxed">
                  "Our stay on the luxury houseboat was the highlight of our Kerala trip. Watching the sunset with freshly caught pearl spot fish fry was unforgettable!"
                </p>
                <p className="text-xs font-semibold text-foreground mt-3">— Marc & Lisa, Switzerland</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Preview Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Frequently Asked <span className="text-primary italic">Questions</span>
            </h2>
            <p className="text-muted-foreground">
              Top questions answered by our local boat captains.
            </p>
          </div>
          
          <div className="space-y-6">
            {[
              {
                q: "What is the difference between private and sharing houseboats?",
                a: "A private houseboat is rented entirely for you, including a dedicated captain, helper, and private chef. Sharing houseboats allow you to book a private air-conditioned bedroom, but you share the common dining area and cruise schedule with other guests."
              },
              {
                q: "What is included in the houseboat package?",
                a: "All private houseboat packages include a welcome drink, traditional Kerala lunch, evening snacks/tea, dinner, and breakfast the next morning, alongside a 5-6 hour cruise itinerary."
              },
              {
                q: "Are the cabins air-conditioned?",
                a: "Yes! Air conditioning is standard in all of our premium and luxury cabins. In deluxe packages, AC runs from 9:00 PM to 6:00 AM, while luxury packages provide full 24-hour AC."
              },
              {
                q: "Can we customize our meal preferences?",
                a: "Absolutely. Once booked, we coordinate with your chef. You can request vegetarian, vegan, non-spicy, or specific seafood dishes (like Kerala Karimeen Pollichathu)."
              }
            ].map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div 
                  key={i} 
                  className="p-6 rounded-2xl border border-border/60 bg-muted/15 space-y-2 cursor-pointer transition-all duration-300 hover:bg-muted/25"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                >
                  <h3 className="font-serif text-lg md:text-xl font-bold flex items-center justify-between gap-3 text-foreground select-none">
                    <span className="flex items-center gap-3">
                      <HelpCircle className="h-5 w-5 md:h-6 md:w-6 text-primary flex-shrink-0" />
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground/60 flex-shrink-0" />
                    )}
                  </h3>
                  {isOpen && (
                    <p className="text-muted-foreground text-sm pl-8 md:pl-9 leading-relaxed transition-all duration-300 animate-slide-down">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/faq">
              <Button variant="outline" className="border-primary/20 text-primary hover:bg-primary/5">
                View All FAQs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Plan Your Visit & Jetty Location */}
      <section className="py-24 bg-muted/20 border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Map Info */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Plan Your <span className="text-secondary italic">Departure</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Most cruises depart from the **Finishing Point Jetty** or **Punnamada Jetty** in Alappuzha. We will coordinate the exact boarding location based on your package and send a captain contact card 24 hours prior.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Boarding Jetty</h4>
                    <p className="text-sm text-muted-foreground">Finishing Point Road, Alappuzha, Kerala 688013</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Boarding Time</h4>
                    <p className="text-sm text-muted-foreground">Standard check-in is 12:00 PM; checkout is 9:00 AM.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7 h-[400px] rounded-3xl overflow-hidden border border-border shadow-inner">
              <iframe
                title="Boarding Jetty Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3936.347514757303!2d76.3496053!3d9.5041042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d0!3zOS41MDQxMDQyLCc3Ni4zNDk2MDUz!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Sticky Mobile WhatsApp Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/95 border-t border-border p-4 md:hidden flex justify-between items-center shadow-lg backdrop-blur-md">
        <div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Immediate Assistance</p>
          <p className="text-sm font-bold text-foreground">Speak with a local captain</p>
        </div>
        <Button size="sm" className="bg-primary text-white hover:bg-primary/95 flex items-center gap-2">
          WhatsApp
        </Button>
      </div>

    </div>
  )
}
