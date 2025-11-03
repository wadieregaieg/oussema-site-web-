"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold">AquaFlow</h3>
            <p className="text-background/80 text-sm leading-relaxed">
              Solutions de plomberie professionnelles depuis 15 ans.
            </p>
            <div className="flex gap-3 pt-2">
              <Facebook className="w-5 h-5 hover:opacity-80 cursor-pointer" />
              <Instagram className="w-5 h-5 hover:opacity-80 cursor-pointer" />
              <Twitter className="w-5 h-5 hover:opacity-80 cursor-pointer" />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Services</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  Réparations
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  Installation
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  Maintenance
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  Urgences
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Entreprise</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  Avis
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-background transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>+216 24 99 20 01</li>
              <li>ajilioussema3@gmail.com</li>
              <li>
                Msaken Sousse
                <br />
                Tunisie
              </li>
              <li>Disponible 24/7</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm text-background/70">
          <p>&copy; 2025 AquaFlow. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
