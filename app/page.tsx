import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ShieldCheck, MapPin, Clock, Users, Anchor, ChevronRight, HelpCircle } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col bg-background text-foreground min-h-screen">
      {/* Editorial Asymmetric Hero Section */}
      <section className="relative w-full min-h-[90vh] py-16 flex items-center overflow-hidden border-b border-border bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto px-4 md:px-6 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Typography & CTAs */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-semibold uppercase tracking-wider">
                <Anchor className="h-3.5 w-3.5 animate-pulse" />
                Alleppey's Finest Backwater Escapes
              </div>
              
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1] max-w-2xl">
                Where the sky kisses the <span className="text-secondary italic font-normal">serene waters</span>.
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl font-light leading-relaxed">
                Journey through the emerald canals of Alappuzha. Private luxury houseboats, traditional shikaras, and scenic adventures curated by verified local captains.
              </p>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <Button size="lg" className="text-base px-8 h-14 bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5">
                  Book via WhatsApp
                </Button>
                <Link href="/house-boats" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8 h-14 border-primary/30 text-foreground hover:bg-muted/50 backdrop-blur-sm transition-all">
                    Explore Our Fleet
                  </Button>
                </Link>
              </div>
              
              {/* Trust Badges */}
              <div className="pt-8 grid grid-cols-3 gap-6 border-t border-border max-w-md">
                <div>
                  <p className="text-3xl font-serif font-bold text-secondary">15+</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Years Running</p>
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold text-secondary">4.9★</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Guest Rating</p>
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold text-secondary">12k+</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Happy Guests</p>
                </div>
              </div>
            </div>
            
            {/* Right Column: Editorial Overlapping Images */}
            <div className="lg:col-span-5 relative h-[500px] w-full hidden md:block">
              {/* Main large image */}
              <div className="absolute top-0 right-0 w-[80%] h-[380px] rounded-3xl overflow-hidden shadow-2xl border-4 border-background transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1593693397690-362bc1788bc5?q=80&w=1200&auto=format&fit=crop')` }}
                />
              </div>
              {/* Overlapping secondary image */}
              <div className="absolute bottom-4 left-0 w-[60%] h-[240px] rounded-3xl overflow-hidden shadow-2xl border-4 border-background transform -rotate-3 hover:rotate-0 transition-transform duration-500 z-10">
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop')` }}
                />
              </div>
              {/* Accents */}
              <div className="absolute top-12 left-12 w-24 h-24 border-2 border-primary/20 rounded-full -z-10" />
              <div className="absolute bottom-24 right-4 w-12 h-12 bg-secondary/10 rounded-xl transform rotate-45 -z-10" />
            </div>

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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Private Houseboats",
                desc: "The ultimate luxury. Overnight stays through scenic lakes with a private captain and personal chef serving authentic Kerala cuisine.",
                price: "₹12,000 / night",
                tag: "Deluxe, Premium & Luxury Tiers",
                image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=800&auto=format&fit=crop",
                href: "/house-boats"
              },
              {
                title: "Sharing Houseboats",
                desc: "An affordable luxury experience. Book a private double bedroom within a shared premium houseboat. Shared dining, private retreat.",
                price: "₹3,500 / person",
                tag: "Budget-Friendly Luxury",
                image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab4?q=80&w=800&auto=format&fit=crop",
                href: "/sharing-houseboat"
              },
              {
                title: "Shikara Rides",
                desc: "Traditional open-air wooden boats. Ideal for exploring narrower canals and villages during the golden hours of the day.",
                price: "₹1,500 / hour",
                tag: "Best for Village Tours",
                image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop",
                href: "/shikara"
              },
              {
                title: "Kayaking Tours",
                desc: "Paddle your way through narrow, quiet canals that big boats can't reach. Immerse yourself in local life at a peaceful pace.",
                price: "₹999 / person",
                tag: "Eco-Adventure",
                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop",
                href: "/kayaking"
              },
              {
                title: "Speedboat Tours",
                desc: "Feel the rush across the wide expanses of Vembanad Lake. Perfect for fast-paced sightseeing and thrilling waterscapes.",
                price: "₹2,500 / ride",
                tag: "High Velocity",
                image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=800&auto=format&fit=crop",
                href: "/speedboat"
              }
            ].map((item, idx) => (
              <Card key={idx} className="group overflow-hidden rounded-3xl border border-border/60 bg-muted/20 hover:bg-muted/40 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <div 
                      className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full text-secondary">
                      {item.tag}
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">{item.desc}</p>
                  </CardContent>
                </div>
                <div className="p-6 pt-0 flex items-center justify-between border-t border-border/40 mt-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Starting from</p>
                    <p className="font-serif font-bold text-primary text-lg">{item.price}</p>
                  </div>
                  <Link href={item.href}>
                    <Button variant="outline" size="sm" className="group/btn border-primary/30 text-primary hover:bg-primary hover:text-white transition-all">
                      Details <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover/btn:translate-x-0.5" />
                    </Button>
                  </Link>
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
                <div className="flex items-center gap-1 text-primary mb-2">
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
            ].map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl border border-border/60 bg-muted/15 space-y-2">
                <h3 className="font-serif text-xl font-bold flex items-start gap-3 text-foreground">
                  <HelpCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  {faq.q}
                </h3>
                <p className="text-muted-foreground text-sm pl-9 leading-relaxed">{faq.a}</p>
              </div>
            ))}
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
