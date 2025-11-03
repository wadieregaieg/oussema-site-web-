"use client"

import Link from "next/link"

export default function CTA() {
  return (
    <section id="contact" className="py-16 lg:py-24" style={{ backgroundColor: "#D3D3D3" }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="font-serif text-4xl lg:text-5xl font-bold" style={{ color: "#003D7A" }}>
            Besoin de Services de Plomberie?
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#333" }}>
            Contactez-nous dès aujourd'hui pour un devis gratuit. Notre équipe est prête à aider!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="/contact"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors font-medium text-lg text-center"
          >
            Demander un Devis
          </Link>
          <a
            href="tel:+21624992001"
            className="border-2 border-primary text-primary px-8 py-4 rounded-lg hover:bg-primary/10 transition-colors font-medium text-lg"
          >
            Appeler: +216 24 99 20 01
          </a>
        </div>
      </div>
    </section>
  )
}
