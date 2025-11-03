"use client"

import { Droplet, Wrench, AlertCircle, Home } from "lucide-react"

const services = [
  {
    icon: <Droplet className="w-8 h-8" />,
    title: "Réparation de Fuites",
    description: "Détection et réparation rapides des fuites d'eau pour éviter les dégâts.",
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: "Installation et Maintenance",
    description: "Installation d'équipements neufs et maintenance régulière des systèmes.",
  },
  {
    icon: <AlertCircle className="w-8 h-8" />,
    title: "Service d'Urgence 24/7",
    description: "Intervention rapide pour les urgences de plomberie à tout moment.",
  },
  {
    icon: <Home className="w-8 h-8" />,
    title: "Plomberie Résidentielle",
    description: "Solutions complètes pour les maisons et appartements modernes.",
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-card py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground">Nos Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une gamme complète de services de plomberie pour tous vos besoins
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-xl border border-border hover:border-primary transition-all hover:shadow-lg group"
            >
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
