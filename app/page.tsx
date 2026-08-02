"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ShieldCheck, MapPin, Clock, Users, Anchor, ChevronRight, HelpCircle, ChevronDown, ChevronUp } from "lucide-react"

export default function Home() {
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({});

  const toggleDropdown = (cardIdx: number, type: 'inclusions' | 'tiers') => {
    const key = `${cardIdx}-${type}`;
    setOpenDropdowns(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };
  const [activeFaq, setActiveFaq] = useState<number>(0);
  const [openProgramIdx, setOpenProgramIdx] = useState<number | null>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute("data-index") || "0", 10);
            setActiveFaq(index);
          }
        });
      },
      {
        root: null,
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0.1,
      }
    );

    const elements = document.querySelectorAll(".faq-scroll-item");
    elements.forEach((el) => observer.observe(el));

    // Scroll Reveal Observer
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px 100px 0px"
      }
    );

    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    revealElements.forEach((el) => revealObserver.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      revealElements.forEach((el) => revealObserver.unobserve(el));
    };
  }, []);

  const scrollToFaq = (index: number) => {
    const el = document.getElementById(`faq-step-${index}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setActiveFaq(index);
    }
  };
  return (
    <div className="flex flex-col bg-background text-foreground min-h-screen">
      {/* Avenora Style Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-background">
        {/* Background Vector Shape Overlay */}
        <img 
          src="https://cdn.prod.website-files.com/6a13e532999601af0ed6354d/6a1a7be25fed8844a9f20c2e_676a5be2241d172da5e474b9a482a63d_Vector%201%20%281%29.webp" 
          className="absolute top-0 right-0 w-full h-full object-cover opacity-60 dark:opacity-20 pointer-events-none z-0" 
          alt="" 
        />
        {/* Large Backdrop Text */}
        <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[18vw] font-black uppercase text-black/[0.02] dark:text-white/[0.01] select-none pointer-events-none tracking-widest text-center leading-none z-0">
          KERALA
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 pt-28 pb-16 w-full">
          {/* Hero Left */}
          <div className="flex-1 space-y-8 text-left max-w-xl">
            <h1 className="font-serif text-4xl md:text-6xl font-extrabold text-foreground leading-[1.08] tracking-tight">
              Tailored journeys for travelers who want more than a standard trip.
            </h1>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-md">
              A premium houseboat experience helping you book luxury backwater stays, shikara sunset cruises, and village kayaking tours in Alappuzha.
            </p>
            <div className="pt-2">
              <Link href="#vessels">
                <Button className="bg-primary text-white hover:bg-primary/95 px-8 h-12 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md uppercase tracking-wider text-xs cursor-pointer">
                  Explore Vessels
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Right */}
          <div className="flex-1 relative w-full max-w-md md:max-w-lg aspect-[4/3] rounded-[24px] overflow-hidden shadow-xl border border-border/40 bg-white dark:bg-zinc-900 p-3 group">
            <div className="absolute top-6 left-6 z-20 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md px-4 py-2 rounded-full shadow-md flex items-center gap-2 border border-border/10">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">Plan your vacation</span>
            </div>
            <div className="w-full h-full relative overflow-hidden rounded-[18px]">
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=800&auto=format&fit=crop')` }}
              />
              <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-20 duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Explore Experiences - Waveyu Styled Pricing Section */}
      <section id="vessels" className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 reveal-on-scroll slide-in-up">
            <div className="space-y-4">
              <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight">
                Choose Your <span className="text-primary">Backwater Vessel</span>
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Every boat is privately operated, fully certified, and curated for absolute comfort and unforgettable vistas.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 items-start">
            {[
              {
                title: "Private Houseboats",
                subtitle: "For ultimate luxury & private overnight stays",
                price: "₹12,000",
                unit: "/ night",
                image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=800&auto=format&fit=crop",
                href: "/house-boats",
                inclusions: [
                  "Welcome drinks on arrival",
                  "Full Kerala lunch, evening snacks, dinner & breakfast",
                  "Air-conditioned bedrooms (9 PM – 6 AM)",
                  "Personal chef & experienced 3-member crew",
                  "Private cabins with attached bathrooms",
                  "Living lounge, dining area & open sundeck",
                  "Music system onboard",
                  "Children below 5 yrs complimentary"
                ],
                tiers: [
                  { name: "Deluxe", price: "₹12,000 / night" },
                  { name: "Premium", price: "₹15,000 / night" },
                  { name: "Luxury", price: "₹18,000 / night" },
                  { name: "Ultra Lux", price: "₹25,000 / night" }
                ]
              },
              {
                title: "Sharing Houseboats",
                subtitle: "For cost-effective private retreats",
                price: "₹3,500",
                unit: "/ night",
                image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab4?q=80&w=800&auto=format&fit=crop",
                href: "/sharing-houseboat",
                inclusions: [
                  "Private air-conditioned double bedroom",
                  "En-suite private bathroom",
                  "Welcome drinks, dinner, and breakfast",
                  "Shared lounge and dining spaces",
                  "Shared cruise itinerary with other guests"
                ],
                tiers: [
                  { name: "Single", price: "₹3,500 / night" },
                  { name: "Double", price: "₹6,000 / night" },
                  { name: "Triple", price: "₹8,500 / night" },
                  { name: "Family", price: "₹11,000 / night" }
                ]
              },
              {
                title: "Shikara Rides",
                subtitle: "For narrow canal & local village exploration",
                price: "₹1,500",
                unit: "/ hour",
                image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop",
                href: "/shikara",
                inclusions: [
                  "Traditional open-air wooden canopy boat",
                  "Expert local helmsman guide",
                  "Access to narrow channels & village canals",
                  "Flexible hourly departure times",
                  "Perfect for sunset & photography golden hours"
                ],
                tiers: [
                  { name: "1 Hour", price: "₹1,500 / hour" },
                  { name: "2 Hours", price: "₹2,800 / tour" },
                  { name: "3 Hours", price: "₹3,900 / tour" },
                  { name: "Half Day", price: "₹6,000 / tour" }
                ]
              },
              {
                title: "Kayaking Tours",
                subtitle: "For eco-adventures & quiet canal paddling",
                price: "₹999",
                unit: "/ person",
                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop",
                href: "/kayaking",
                inclusions: [
                  "Premium single/tandem sit-on kayaking gear",
                  "Certified safety kayaker guide",
                  "Lifejackets and dry bags provided",
                  "Explore narrowest water pathways",
                  "Complimentary fresh coconut water"
                ],
                tiers: [
                  { name: "Sunrise", price: "₹999 / person" },
                  { name: "Sunset", price: "₹1,200 / person" },
                  { name: "Canal Tour", price: "₹1,500 / person" },
                  { name: "Full Day", price: "₹2,500 / person" }
                ]
              }
            ].map((item, idx) => {
              const isInclusionsOpen = !!openDropdowns[`${idx}-inclusions`];
              const isTiersOpen = !!openDropdowns[`${idx}-tiers`];

              return (
                <div 
                  key={idx} 
                  className="bg-white dark:bg-zinc-950 border border-border/80 rounded-[32px] lg:rounded-[40px] p-6 lg:p-8 xl:p-10 shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-all duration-300 relative overflow-hidden reveal-on-scroll slide-in-up"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div>
                    {/* Large Card Media Banner */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] mb-6 border border-border/30 shadow-inner">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                    </div>

                    {/* Vessel Text */}
                    <div className="space-y-1 lg:space-y-2">
                      <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold font-serif text-foreground">
                        <strong>{item.title}</strong>
                      </h3>
                      <div className="text-xs lg:text-sm text-muted-foreground font-light leading-relaxed">{item.subtitle}</div>
                    </div>

                    {/* Pricing info */}
                    <div className="flex items-baseline gap-1 mt-4 lg:mt-6 mb-5 lg:mb-6">
                      <span className="text-xs lg:text-sm text-muted-foreground font-semibold uppercase tracking-wider mr-1">from</span>
                      <span className="text-2xl lg:text-3xl xl:text-4xl font-bold font-serif text-primary">{item.price}</span>
                      <span className="text-xs lg:text-sm text-muted-foreground font-light">{item.unit}</span>
                    </div>

                    {/* Action Button */}
                    <Link href={item.href} className="w-full block mb-5 lg:mb-6">
                      <Button className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-semibold text-xs lg:text-sm py-5 lg:py-6">
                        Details & Packages
                      </Button>
                    </Link>
                  </div>

                  {/* Dropdowns */}
                  <div>
                    <div className="border-t border-border/60 my-2 lg:my-3" />
                    
                    {/* What's Included */}
                    <div className="w-full">
                      <button 
                        onClick={() => toggleDropdown(idx, 'inclusions')} 
                        className="flex items-center justify-between text-xs lg:text-sm font-semibold py-2.5 lg:py-3.5 w-full text-left text-foreground hover:text-primary transition-colors cursor-pointer focus:outline-none"
                      >
                        <div>What’s included?</div>
                        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${isInclusionsOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {isInclusionsOpen && (
                        <div className="pt-3 pb-5 transition-all duration-300 animate-slide-down">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3">
                            What's Included
                          </div>
                          <div className="flex flex-col gap-2.5">
                            {item.inclusions.map((inc, i) => (
                              <div key={i} className="flex gap-3 items-center text-[12px] lg:text-sm text-foreground/80 font-normal leading-relaxed">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-emerald-500">
                                  <path d="M20 6 9 17l-5-5"/>
                                </svg>
                                <span>{inc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-border/40" />

                    {/* Available Tiers */}
                    <div className="w-full">
                      <button 
                        onClick={() => toggleDropdown(idx, 'tiers')} 
                        className="flex items-center justify-between text-xs lg:text-sm font-semibold py-2.5 lg:py-3.5 w-full text-left text-foreground hover:text-primary transition-colors cursor-pointer focus:outline-none"
                      >
                        <div>Available Tiers & Price</div>
                        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${isTiersOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {isTiersOpen && (
                        <div className="pt-2 pb-2 space-y-2 transition-all duration-300 animate-slide-down">
                          <div className="flex flex-col gap-2">
                            {item.tiers.map((tier, i) => (
                              <div key={i} className="flex justify-between items-center text-[11px] lg:text-xs xl:text-[13px] border-b border-border/20 pb-1.5 last:border-0 last:pb-0 text-muted-foreground">
                                <span className="font-semibold text-foreground">{tier.name}</span>
                                <span className="text-primary font-mono font-semibold">{tier.price}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-background border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          {/* Section Header */}
          <div className="flex flex-col items-start text-left mb-16 relative">
            <span className="absolute left-0 top-0 text-[10px] uppercase tracking-widest text-muted-foreground font-mono hidden md:block">
              Gallery
            </span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono md:hidden mb-2">
              Gallery
            </span>
            <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight">
              The best tour of Alappuzha <br />
              <span className="font-serif italic font-light text-primary md:text-4xl mt-2 block">in customer photos</span>
            </h2>
          </div>

          {/* Gallery Layout Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Column 1 (Left): Tall Image and peeking lower image */}
            <div className="space-y-6 flex flex-col justify-start">
              <div 
                className="relative aspect-[3/4] overflow-hidden rounded-[24px] group border border-border/20 shadow-sm reveal-on-scroll slide-in-up"
                style={{ transitionDelay: '0ms' }}
              >
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1593693397690-362bc1788bc5?q=80&w=800&auto=format&fit=crop')` }}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 z-10">
                  <p className="text-white text-xs font-semibold drop-shadow-sm">Overnight Private Cruise</p>
                </div>
              </div>
              
              <div 
                className="relative aspect-[16/10] overflow-hidden rounded-[24px] group border border-border/20 shadow-sm reveal-on-scroll slide-in-up"
                style={{ transitionDelay: '150ms' }}
              >
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1582555172866-f73bb12a2ab4?q=80&w=800&auto=format&fit=crop')` }}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 z-10">
                  <p className="text-white text-xs font-semibold drop-shadow-sm">Premium Cozy Cabins</p>
                </div>
              </div>
            </div>

            {/* Column 2 & 3: Wide Top Image and Two Vertical Bottom Images */}
            <div className="md:col-span-2 space-y-6 flex flex-col justify-start">
              
              {/* Wide Top Image */}
              <div 
                className="relative aspect-[16/10] overflow-hidden rounded-[24px] group border border-border/20 shadow-sm reveal-on-scroll slide-in-up"
                style={{ transitionDelay: '100ms' }}
              >
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=800&auto=format&fit=crop')` }}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 z-10">
                  <p className="text-white text-xs font-semibold drop-shadow-sm">Lake Vembanad Sunset Vistas</p>
                </div>
              </div>

              {/* Two Bottom Vertical Images */}
              <div className="grid grid-cols-2 gap-6">
                <div 
                  className="relative aspect-[3/4] overflow-hidden rounded-[24px] group border border-border/20 shadow-sm reveal-on-scroll slide-in-up"
                  style={{ transitionDelay: '200ms' }}
                >
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop')` }}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 z-10">
                    <p className="text-white text-xs font-semibold drop-shadow-sm">Golden Hours on Shikara</p>
                  </div>
                </div>

                <div 
                  className="relative aspect-[3/4] overflow-hidden rounded-[24px] group border border-border/20 shadow-sm reveal-on-scroll slide-in-up"
                  style={{ transitionDelay: '250ms' }}
                >
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop')` }}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 z-10">
                    <p className="text-white text-xs font-semibold drop-shadow-sm">Paddling Alley Canals</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* About Us Section (Waveyu Overview Model) */}
      <section id="about" className="py-20 bg-muted/10 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            
            {/* Left Content Column */}
            <div className="space-y-6 reveal-on-scroll slide-in-left">
              {/* Eyebrow */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  About Us
                </span>
                <span className="h-px w-6 bg-primary/40 rounded"></span>
              </div>
              
              {/* Heading */}
              <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight">
                Spend a week living in a traveler's paradise — <span className="text-primary italic font-serif font-light">Alleppey</span>
              </h2>

              {/* Tag capsules */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {[
                  "Private Luxury Boathouses",
                  "Traditional Karimeen Meals",
                  "Expert Local Navigators"
                ].map((tag, i) => (
                  <div key={i} className="flex items-center gap-1.5 bg-background dark:bg-zinc-900 px-3.5 py-1.5 rounded-full border border-border/60 shadow-sm text-xs font-semibold text-foreground">
                    <span className="text-[#22c55e] font-bold">✓</span>
                    {tag}
                  </div>
                ))}
              </div>

              {/* Description Paragraph */}
              <p className="text-muted-foreground text-sm leading-relaxed pt-2">
                Alappuzha has drawn travelers for decades: a legendary destination with serene waterways for every speed. Cruise every day on a private houseboat, paddle down quiet village canals, and connect with local chefs. This is the kind of journey that stays with you long after you leave.
              </p>

              {/* Action Button */}
              <div className="pt-4">
                <a href="#vessels" className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white text-xs font-bold rounded-full shadow-md transition-all active:scale-95 group">
                  Book Your Journey
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Right Media Column */}
            <div className="w-full space-y-6 lg:mt-3 reveal-on-scroll slide-in-right">
              {/* Details Grid */}
              <div className="grid grid-cols-3 gap-4 border-b border-border/40 pb-6">
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1">Where</p>
                  <p className="text-xs font-bold text-foreground">Alappuzha, Kerala</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1">When</p>
                  <p className="text-xs font-bold text-foreground">All Year Round</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1">For whom</p>
                  <p className="text-xs font-bold text-foreground">Families & Groups</p>
                </div>
              </div>

              {/* Highlight Image Block with Badge */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] border border-border/20 shadow-md group">
                <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-white/20">
                  trip highlights
                </div>
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1605300227189-98013f9c6d36?q=80&w=800&auto=format&fit=crop')` }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Ready CTA Section (Waveyu Model) */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="relative overflow-hidden rounded-[32px] md:rounded-[40px] py-20 md:py-28 px-6 text-center shadow-xl border border-border/20 z-10">
            {/* Absolute Background Image Overlay */}
            <div className="absolute inset-0 z-0">
              <div 
                className="w-full h-full bg-cover bg-center brightness-[0.45]"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1200&auto=format&fit=crop')` }}
              />
            </div>
            
            {/* Content Container */}
            <div className="relative z-10 space-y-4 reveal-on-scroll slide-in-up">
              <div className="flex justify-center items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-primary-foreground/90 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                  Ready?
                </span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                Your spot is waiting! <br />
                <span className="text-primary-foreground/90 font-sans font-medium">Come join us!</span>
              </h2>

              <div className="pt-6">
                <a href="#vessels" className="inline-flex items-center gap-2.5 px-8 py-4 bg-white hover:bg-neutral-50 text-neutral-900 text-xs md:text-sm font-bold rounded-full shadow-lg transition-transform active:scale-95 group">
                  Book Your Cruise
                  <ChevronRight className="h-4 w-4 text-neutral-800 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* What We've Planned For You Section (Waveyu Accordion Model) */}
      <section className="py-20 bg-muted/20 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4 reveal-on-scroll slide-in-up">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  Program
                </span>
                <span className="h-px w-6 bg-primary/40 rounded"></span>
              </div>
              <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                What’s <span className="text-primary italic font-light">included</span> in your cruise:
              </h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              A carefully curated timeline of your journey, ensuring you experience the best of Alappuzha.
            </p>
          </div>

          {/* Program Accordion List */}
          <div className="space-y-4 reveal-on-scroll slide-in-up">
            {[
              {
                time: "Drinks",
                title: "Welcome drinks on arrival",
                desc: "Sip on freshly harvested sweet tender coconut water or local fresh juices immediately as you step aboard the vessel.",
                bullets: ["Tender coconut water", "Fresh local juices", "Greeting by the crew"],
                img: "https://images.unsplash.com/photo-1593693397690-362bc1788bc5?q=80&w=600&auto=format&fit=crop"
              },
              {
                time: "Meals",
                title: "Full Kerala lunch, evening snacks, dinner & breakfast",
                desc: "Savor a complete culinary voyage curated by your on-board chef, featuring traditional pearl spot fish fry, fresh tea/snacks, and overnight meals.",
                bullets: ["Traditional banana leaf meals", "Chef-prepared fresh recipes", "Evening snacks & tea"],
                img: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=600&auto=format&fit=crop"
              },
              {
                time: "AC Cabin",
                title: "Air-conditioned bedrooms (9 PM – 6 AM)",
                desc: "Sleep comfortably in fully climate-controlled bedrooms configured to run throughout the night for peaceful rest.",
                bullets: ["Overnight air conditioning", "Premium bedding & linens", "Quiet cabin isolation"],
                img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop"
              },
              {
                time: "Crew",
                title: "Personal chef & experienced 3-member crew",
                desc: "Your private cruise features a dedicated chef, captain, and cabin helper managing every detail of the navigation and service.",
                bullets: ["Custom menus by request", "Expert navigation captains", "Attentive 3-member crew"],
                img: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab4?q=80&w=600&auto=format&fit=crop"
              },
              {
                time: "Cabins",
                title: "Private cabins with attached bathrooms",
                desc: "Each double bedroom is fully private, featuring en-suite attached bathrooms with modern fixtures and fresh toiletries.",
                bullets: ["En-suite private bathrooms", "Modern bathroom fixtures", "Fresh towels & toiletries"],
                img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop"
              },
              {
                time: "Decks",
                title: "Living lounge, dining area & open sundeck",
                desc: "Enjoy spacious shared deck zones featuring comfortable seating, open-air dining tables, and a front observation sundeck.",
                bullets: ["Panoramic observation deck", "Spacious wooden dining lounge", "Front sundeck seating"],
                img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600&auto=format&fit=crop"
              },
              {
                time: "Music",
                title: "Music system onboard",
                desc: "Connect your devices to the boat's high-quality sound system to play your favorite playlists while sailing.",
                bullets: ["Bluetooth audio connection", "Deck-wide speaker setup", "Quiet hours compatible"],
                img: "https://images.unsplash.com/photo-1605300227189-98013f9c6d36?q=80&w=800&auto=format&fit=crop"
              },
              {
                time: "Family",
                title: "Children below 5 yrs complimentary",
                desc: "Bring the whole family along. All children under five years of age stay and dine for free on board.",
                bullets: ["Complimentary dining & stay", "Child safety lifejackets", "Family friendly layouts"],
                img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop"
              }
            ].map((step, idx) => {
              const isOpen = openProgramIdx === idx;
              
              return (
                <div 
                  key={idx} 
                  className="border-b border-border/60 last:border-0 pb-4 last:pb-0"
                >
                  {/* Accordion Trigger */}
                  <button 
                    onClick={() => setOpenProgramIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left py-4 focus:outline-none group cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {step.time}
                      </span>
                      <h3 className="font-sans text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                        {step.title}
                      </h3>
                    </div>
                    <div className="p-1.5 rounded-full bg-muted/60 text-muted-foreground group-hover:text-foreground group-hover:bg-muted transition-all">
                      <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {/* Accordion Body */}
                  {isOpen && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 pb-6 animate-slide-down">
                      {/* Description Text */}
                      <div className="space-y-4 pr-0 md:pr-4 flex flex-col justify-center">
                        <p className="text-muted-foreground text-sm leading-relaxed font-light">
                          {step.desc}
                        </p>
                        
                        {/* Timetable/Bullets */}
                        <div className="space-y-2">
                          {step.bullets.map((bullet, i) => (
                            <div key={i} className="flex gap-2 items-center text-xs text-foreground font-semibold">
                              <span className="text-[#22c55e]">✓</span>
                              {bullet}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Step Image */}
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-border/20 shadow-sm">
                        <img 
                          src={step.img} 
                          alt={step.title} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Reviews Section (alleppeytourism.in inspired model) */}
      <section className="py-20 bg-background border-t border-border/30 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          {/* Section Header */}
          <div className="flex flex-col items-start mb-10 reveal-on-scroll slide-in-up">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary flex items-center gap-2 mb-2">
              Reviews <span className="h-px w-6 bg-primary/40 rounded"></span>
            </p>
            <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight mb-3">
              What our guests say
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
              Over 2,000 happy travellers and counting. Here's what they wrote on Google.
            </p>
          </div>

          {/* Slider Container */}
          <div className="relative w-full">
            <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 md:-mx-6 md:px-6 reveal-on-scroll slide-in-up" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              <div className="flex gap-5 w-max">
                {[
                  {
                    name: "Priya Menon",
                    body: "Absolutely magical experience! The houseboat was spotless, food was incredible — proper Kerala meals cooked fresh. Crew was very friendly and went above and beyond. Sunsets on Vembanad Lake are something else. Will be back!",
                    time: "2 weeks ago",
                    rating: 5,
                    avatar: "PM"
                  },
                  {
                    name: "Rahul Sharma",
                    body: "Booked the sharing houseboat as a solo traveller and it was perfect. Met other travellers, private cabin with AC, and the backwater route was stunning. Great value for money. WhatsApp booking was super easy too.",
                    time: "1 month ago",
                    rating: 5,
                    avatar: "RS"
                  },
                  {
                    name: "Ananya & Vikram",
                    body: "We did the kayaking tour at sunrise and it was the highlight of our entire Kerala trip. The guide knew every canal and showed us parts of Alleppey tourists never see. Highly highly recommend!",
                    time: "3 weeks ago",
                    rating: 5,
                    avatar: "AV"
                  },
                  {
                    name: "James & Sarah",
                    body: "Came all the way from the UK and this was worth every rupee. Private houseboat for two nights, the crew cooked the most delicious karimeen fish fry, and the nights anchored near the village were incredibly peaceful.",
                    time: "2 months ago",
                    rating: 5,
                    avatar: "JS"
                  },
                  {
                    name: "Emily Watson",
                    body: "We booked a private 3-bedroom houseboat for our family. The chef served the most delicious traditional meals, and the sunset cruise on Vembanad Lake was magical.",
                    time: "July 2026",
                    rating: 5,
                    avatar: "EW"
                  },
                  {
                    name: "Rajesh Kumar",
                    body: "Outstanding service. The Shikara ride through the narrow canals gave us a real look at village life. Highly recommended for couples seeking quiet romantic tours.",
                    time: "June 2026",
                    rating: 5,
                    avatar: "RK"
                  }
                ].map((rev, i) => (
                  <figure key={i} className="relative flex-shrink-0 w-[300px] sm:w-[340px] rounded-2xl border border-border/80 px-5 pt-5 pb-6 bg-white dark:bg-zinc-950 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="flex flex-row items-center justify-between mb-3">
                      <div className="flex flex-row items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-xs">
                          {rev.avatar}
                        </div>
                        <div>
                          <figcaption className="text-[13px] font-semibold text-foreground leading-tight">{rev.name}</figcaption>
                          <p className="text-[11px] text-muted-foreground mt-0.5">{rev.time}</p>
                        </div>
                      </div>
                      <svg viewBox="0 0 24 24" width="18" height="18" className="flex-shrink-0 self-start">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                      </svg>
                    </div>
                    <div className="flex gap-0.5 mb-2.5">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <svg key={idx} width="13" height="13" viewBox="0 0 24 24" fill="#fbbf24">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                        </svg>
                      ))}
                    </div>
                    <blockquote className="text-[13px] leading-[1.6] text-muted-foreground line-clamp-4 italic">
                      "{rev.body}"
                    </blockquote>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* FAQ Preview Section (Interactive Scroll-Spy Layout) */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-left mb-16 space-y-4 reveal-on-scroll slide-in-up">
            <h2 className="font-sans text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Frequently Asked <span className="text-primary italic">Questions</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl font-light">
              A straightforward guide from our captains, helping you plan your cruise with absolute clarity.
            </p>
          </div>

          <div className="grid grid-cols-12 gap-4 md:gap-12 items-start relative">
            {/* Left Side: Sticky Vertical Navigation (Visible on both Desktop and Mobile) */}
            <div className="col-span-3 md:col-span-4 sticky top-28 z-20 self-start">
              <div className="flex flex-col space-y-4 pr-1 md:pr-2">
                {[
                  { id: "q1", num: "01", label: "Kickoff", title: "Private vs Sharing" },
                  { id: "q2", num: "02", label: "Setup", title: "Package Inclusions" },
                  { id: "q3", num: "03", label: "AC Cabin", title: "Air Conditioning" },
                  { id: "q4", num: "04", label: "Meals", title: "Meal Customization" },
                ].map((item, idx) => {
                  const isActive = activeFaq === idx;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToFaq(idx)}
                      className={`group flex items-center justify-center sm:justify-start gap-3 text-left transition-all duration-500 py-2.5 px-3 md:px-4 rounded-[12px] md:rounded-[16px] focus:outline-none w-full ${
                        isActive
                          ? "bg-white dark:bg-zinc-900 shadow-md border border-border/80 text-foreground scale-[1.02]"
                          : "text-muted-foreground hover:text-foreground hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30"
                      }`}
                    >
                      <span
                        className={`text-xs md:text-sm font-mono font-bold transition-colors duration-300 ${
                          isActive ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="text-xs md:text-sm font-sans font-semibold tracking-wide hidden sm:inline truncate">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Scrollable FAQ Slides */}
            <div className="col-span-9 md:col-span-8 space-y-12">
              {[
                {
                  id: "faq-step-0",
                  q: "What is the difference between private and sharing houseboats?",
                  a: "A private houseboat is rented entirely for you, including a dedicated captain, helper, and private chef. Sharing houseboats allow you to book a private air-conditioned bedroom, but you share the common dining area and cruise schedule with other guests.",
                  summary: "Private gives you full control of crew & cruise itinerary; Sharing offers a cost-effective private bedroom.",
                  img: "https://images.unsplash.com/photo-1593693397690-362bc1788bc5?q=80&w=1200&auto=format&fit=crop",
                  caption: "Q1: Private vs Sharing",
                  takeaway: "Your Choice of Privacy"
                },
                {
                  id: "faq-step-1",
                  q: "What is included in the houseboat package?",
                  a: "All private houseboat packages include a welcome drink, traditional Kerala lunch, evening snacks/tea, dinner, and breakfast the next morning, alongside a 5-6 hour cruise itinerary.",
                  summary: "Complete cruise itinerary, dedicated crew, and 3 fresh meals plus snacks.",
                  img: "https://images.unsplash.com/photo-1601050690597-df056fb49785?q=80&w=1200&auto=format&fit=crop",
                  caption: "Q2: Package Inclusions",
                  takeaway: "All-Inclusive Dining & Cruise"
                },
                {
                  id: "faq-step-2",
                  q: "Are the cabins air-conditioned?",
                  a: "Yes! Air conditioning is standard in all of our premium and luxury cabins. In deluxe packages, AC runs from 9:00 PM to 6:00 AM, while luxury packages provide full 24-hour AC.",
                  summary: "Deluxe: Night AC (9 PM - 6 AM). Premium & Luxury: 24-Hour continuous AC.",
                  img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
                  caption: "Q3: Air Conditioning",
                  takeaway: "AC Cabin Comfort"
                },
                {
                  id: "faq-step-3",
                  q: "Can we customize our meal preferences?",
                  a: "Absolutely. Once booked, we coordinate with your chef. You can request vegetarian, vegan, non-spicy, or specific seafood dishes (like Kerala Karimeen Pollichathu).",
                  summary: "Coordinate directly with your private chef for custom dietary or spice requirements.",
                  img: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1200&auto=format&fit=crop",
                  caption: "Q4: Meal Customization",
                  takeaway: "Chef-Curated Local Cuisine"
                }
              ].map((item, idx) => {
                const isActive = activeFaq === idx;
                return (
                  <div
                    key={item.id}
                    id={item.id}
                    data-index={idx}
                    className="faq-scroll-item scroll-mt-28 space-y-6 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      opacity: isActive ? 1 : 0.35,
                      transform: isActive ? "scale(1) translateY(0)" : "scale(0.96) translateY(24px)",
                    }}
                  >
                    {/* Image Block (Process Media) */}
                    <div className="relative aspect-[16/10] md:aspect-[16/9] rounded-[24px] overflow-hidden shadow-md border border-border/40">
                      <img
                        src={item.img}
                        alt={item.q}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full border border-border/50 text-[10px] font-mono font-bold text-primary">
                        {item.caption}
                      </div>
                    </div>

                    {/* Content Block (Process Card) */}
                    <div className="p-6 md:p-8 rounded-[24px] bg-[#f4f4f2] dark:bg-zinc-900 border border-border/30 space-y-4 shadow-sm">
                      <div className="space-y-1">
                        <span className="text-xs font-mono font-semibold text-primary uppercase tracking-widest">
                          Question {idx + 1}
                        </span>
                        <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground">
                          {item.q}
                        </h3>
                      </div>

                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed font-sans font-light">
                        {item.a}
                      </p>

                      {/* Quick Takeaway box */}
                      <div className="p-4 rounded-xl bg-white/70 dark:bg-zinc-950/70 border border-border/40 space-y-1">
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-primary">
                          {item.takeaway}
                        </span>
                        <p className="text-xs font-medium text-foreground leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-center mt-16">
            <Link href="/faq">
              <Button variant="outline" className="border-primary/20 text-primary hover:bg-primary hover:text-white rounded-full px-6 py-2 transition-all">
                View All FAQs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Plan Your Visit & Jetty Location */}
      <section className="py-20 bg-muted/20 border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Map Info */}
            <div className="lg:col-span-5 space-y-6 reveal-on-scroll slide-in-left">
              <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground">
                Plan Your <span className="text-primary italic">Departure</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Most cruises depart from the **Finishing Point Jetty** or **Punnamada Jetty** in Alappuzha. We will coordinate the exact boarding location based on your package and send a captain contact card 24 hours prior.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-serif font-bold text-foreground text-sm">Boarding Jetty</h4>
                    <p className="text-xs text-muted-foreground">Finishing Point Road, Alappuzha, Kerala 688013</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-serif font-bold text-foreground text-sm">Boarding Time</h4>
                    <p className="text-xs text-muted-foreground">Standard check-in is 12:00 PM; checkout is 9:00 AM.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7 h-[400px] rounded-[24px] overflow-hidden border border-border shadow-inner reveal-on-scroll slide-in-right">
              <iframe
                title="Boarding Jetty Location"
                src="https://maps.google.com/maps?q=Finishing%20Point%20Jetty,%20Alappuzha,%20Kerala&t=&z=15&ie=UTF8&iwloc=&output=embed"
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
        <Link href="https://wa.me/919747362645" target="_blank" rel="noopener noreferrer">
          <Button size="sm" className="bg-primary text-white hover:bg-primary/95 flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider">
            WhatsApp
          </Button>
        </Link>
      </div>

    </div>
  )
}
