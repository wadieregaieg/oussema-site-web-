"use client"

import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo - Updated to Ajili Group logo */}
          <Link href="/" className="flex items-center gap-3">
            <img src="/ajili-group-logo.png" alt="Ajili Group" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Accueil
            </Link>
            <Link href="/portfolio" className="text-foreground hover:text-primary transition-colors">
              Portfolio
            </Link>
            <Link href="#services" className="text-foreground hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="#about" className="text-foreground hover:text-primary transition-colors">
              À Propos
            </Link>
            <Link href="#testimonials" className="text-foreground hover:text-primary transition-colors">
              Avis
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button className="flex items-center gap-2 text-primary hover:text-primary/80">
              <Phone size={20} />
              <span>+216 24992001</span>
            </button>
            <Link
              href="/contact"
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Demander un Devis
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-3">
            <Link href="/" className="block text-foreground hover:text-primary">
              Accueil
            </Link>
            <Link href="/portfolio" className="block text-foreground hover:text-primary">
              Portfolio
            </Link>
            <Link href="#services" className="block text-foreground hover:text-primary">
              Services
            </Link>
            <Link href="#about" className="block text-foreground hover:text-primary">
              À Propos
            </Link>
            <Link href="#testimonials" className="block text-foreground hover:text-primary">
              Avis
            </Link>
            <Link href="/contact" className="block text-foreground hover:text-primary">
              Contact
            </Link>
            <Link
              href="/contact"
              className="w-full bg-primary text-primary-foreground px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors font-medium text-center block"
            >
              Demander un Devis
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
