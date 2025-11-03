"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"

const portfolioProjects = [
  {
    id: 1,
    title: "Installation Tuyauterie Complète",
    category: "Installation",
    image: "/bathroom-plumbing-installation.png",
    description: "Installation complète de tuyauterie dans une maison de 200m²",
  },
  {
    id: 2,
    title: "Rénovation Salle de Bain",
    category: "Rénovation",
    image: "/modern-bathroom-renovation.png",
    description: "Rénovation d'une salle de bain avec nouvelle plomberie",
  },
  {
    id: 3,
    title: "Remplacement Chaudière",
    category: "Chauffage",
    image: "/boiler-heating-system-installation.jpg",
    description: "Installation d'une nouvelle chaudière haute performance",
  },
  {
    id: 4,
    title: "Débouchage Conduite",
    category: "Maintenance",
    image: "/pipe-unclogging-plumbing-work.jpg",
    description: "Débouchage et nettoyage de conduites",
  },
  {
    id: 5,
    title: "Installation Cuisine Moderne",
    category: "Installation",
    image: "/modern-kitchen-plumbing-sink.jpg",
    description: "Installation de plomberie pour cuisine aménagée",
  },
  {
    id: 6,
    title: "Réparation Fuite d'Eau",
    category: "Réparation",
    image: "/water-leak-repair-plumbing.jpg",
    description: "Réparation d'une fuite majeure et renforcement des joints",
  },
]

const categories = ["Tous", "Installation", "Rénovation", "Chauffage", "Maintenance", "Réparation"]

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("Tous")

  const filteredProjects =
    selectedCategory === "Tous" ? portfolioProjects : portfolioProjects.filter((p) => p.category === selectedCategory)

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Notre Portfolio</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Découvrez nos réalisations et les travaux de plomberie que nous avons effectués pour nos clients
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 group"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-muted">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-serif text-xl font-bold text-foreground">{project.title}</h3>
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-foreground/70 text-sm">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/5 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Vous aimez nos réalisations ?
          </h2>
          <p className="text-lg text-foreground/70 mb-8">Contactez-nous pour discuter de votre projet de plomberie</p>
          <Link
            href="/contact"
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium text-lg"
          >
            Demander un Devis Gratuit
          </Link>
        </div>
      </section>
    </main>
  )
}
