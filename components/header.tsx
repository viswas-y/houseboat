import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Anchor, Menu } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Anchor className="h-6 w-6 text-primary" />
          <span className="font-serif text-xl font-bold tracking-tight text-foreground uppercase">
            kayal<span className="text-[#86efac] font-normal lowercase italic">yathra</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/house-boats" className="transition-colors hover:text-primary">
            Houseboats
          </Link>
          <Link href="/sharing-houseboat" className="transition-colors hover:text-primary">
            Sharing
          </Link>
          <Link href="/shikara" className="transition-colors hover:text-primary">
            Shikara
          </Link>
          <Link href="/kayaking" className="transition-colors hover:text-primary">
            Kayaking
          </Link>
          <Link href="/gallery" className="transition-colors hover:text-primary">
            Gallery
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="default" className="hidden md:inline-flex">
            Book on WhatsApp
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
