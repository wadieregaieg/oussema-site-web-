"use client"

import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Jean Dupont",
    role: "Propriétaire",
    text: "Service professionnel et rapide. Les techniciens étaient courtois et compétents. Je recommande!",
    rating: 5,
  },
  {
    name: "Marie Laurent",
    role: "Manager Immobilier",
    text: "Excellent service pour notre immeuble. Disponibilité 24/7 très appréciée. Merci!",
    rating: 5,
  },
  {
    name: "Pierre Moreau",
    role: "Restaurateur",
    text: "Intervention rapide pour une fuite urgente. Prix honnête et travail bien fait.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-card py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground">Avis Clients</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Ce que nos clients disent de notre service</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-xl border border-border hover:shadow-lg transition-all"
            >
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating)
                  .fill(null)
                  .map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed italic">"{testimonial.text}"</p>
              <div>
                <p className="font-serif font-bold text-foreground">{testimonial.name}</p>
                <p className="text-muted-foreground text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
