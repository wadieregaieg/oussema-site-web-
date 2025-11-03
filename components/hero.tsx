"use client"

import Link from "next/link"

export default function Hero() {
  return (
    <section className="bg-background py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground text-pretty">
                Solutions de plomberie professionnelles
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Depuis plus de 15 ans, nous offrons des services de plomberie de qualité supérieure pour les clients
                résidentiels et commerciaux.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors font-medium text-lg text-center"
              >
                Demander un Devis Gratuit
              </Link>
              <button className="border-2 border-primary text-primary px-8 py-4 rounded-lg hover:bg-primary/10 transition-colors font-medium text-lg">
                En Savoir Plus
              </button>
            </div>

            <div className="flex gap-12 pt-4">
              <div>
                <p className="font-serif text-3xl font-bold text-primary">500+</p>
                <p className="text-muted-foreground">Clients Satisfaits</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-primary">24/7</p>
                <p className="text-muted-foreground">Service d'Urgence</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-primary">15+</p>
                <p className="text-muted-foreground">Années d'Expérience</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative h-96 lg:h-full">
            <img
              src="/professional-plumber-fixing-pipe.jpg"
              alt="Plombier professionnel"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
