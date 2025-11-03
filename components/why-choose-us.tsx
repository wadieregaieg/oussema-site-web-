"use client"

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-background py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/experienced-plumber-team-working.jpg"
              alt="Notre équipe"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground">Pourquoi Nous Choisir</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nous nous engageons à fournir des services de plomberie de la plus haute qualité avec professionnalisme
                et fiabilité.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  number: "1",
                  title: "Expertise Reconnue",
                  desc: "Techniciens certifiés avec des années d'expérience",
                },
                {
                  number: "2",
                  title: "Garantie de Qualité",
                  desc: "Tous nos travaux sont garantis avec satisfaction client",
                },
                { number: "3", title: "Tarifs Transparents", desc: "Prix justes sans frais cachés, devis gratuit" },
                {
                  number: "4",
                  title: "Rapide et Efficace",
                  desc: "Interventions rapides minimisant les perturbations",
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-serif font-bold text-lg">
                    {item.number}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
