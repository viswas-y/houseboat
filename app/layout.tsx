import type { Metadata } from "next";
import { Inter, Playfair_Display, Space_Grotesk, Bebas_Neue, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alappuzha Backwater Experiences | Book Houseboats & More",
  description: "Experience the magic of Kerala backwaters. Book premium houseboats, shikara rides, kayaking, and speedboats in Alleppey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${spaceGrotesk.variable} ${bebas.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />

        {/* Floating Enquiry & WhatsApp Buttons */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
          {/* Enquiry Button */}
          <a 
            href="#contact" 
            className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 animate-float cursor-pointer"
            title="Enquire Now"
          >
            {/* Pulsing ring */}
            <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping opacity-75 group-hover:animate-none"></span>
            {/* Chat/Enquiry icon */}
            <svg 
              className="h-6 w-6 relative z-10 fill-none stroke-current" 
              viewBox="0 0 24 24" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </a>

          {/* WhatsApp Button */}
          <a 
            href="https://wa.me/919747362645" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#22c55e] text-white shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 animate-float-delayed cursor-pointer"
            title="WhatsApp Chat"
          >
            {/* Pulsing ring */}
            <span className="absolute inset-0 rounded-full bg-[#22c55e]/40 animate-ping opacity-75 group-hover:animate-none"></span>
            {/* WhatsApp icon */}
            <svg className="h-6.5 w-6.5 relative z-10 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.634-1.023-5.11-2.885-6.974-1.862-1.864-4.339-2.89-6.985-2.891-5.44 0-9.865 4.42-9.87 9.86-.001 1.77.461 3.5 1.34 5.004L1.86 21.042l5.887-1.542zm11.196-7.618c-.301-.15-1.785-.881-2.056-.979-.272-.1-.469-.15-.667.15-.198.3-.765.979-.938 1.178-.173.199-.347.224-.648.075-.3-.15-1.266-.467-2.41-1.488-.89-.794-1.49-1.775-1.665-2.074-.173-.3-.018-.462.13-.61.135-.133.301-.35.451-.524.149-.174.199-.299.299-.499.1-.2.05-.375-.025-.524-.075-.15-.667-1.605-.913-2.197-.24-.578-.485-.5-.667-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.785-.73 2.036-1.436.25-.705.25-1.312.176-1.436-.075-.124-.272-.199-.573-.349z" />
            </svg>
          </a>
        </div>
      </body>
    </html>
  );
}
