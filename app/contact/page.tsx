import Header from "@/components/header"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Nous Contacter</h1>
            <p className="text-lg text-foreground/70">
              Avez-vous des questions? Nous serions ravis d'entendre parler de vous. Envoyez-nous un message et nous
              vous répondrons dès que possible.
            </p>
          </div>

          <ContactForm />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">📞</div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Téléphone</h3>
              <p className="text-foreground/70">+216 24992001</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">✉️</div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Email</h3>
              <p className="text-foreground/70">ajilioussema3@gmail.com</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">📍</div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Adresse</h3>
              <p className="text-foreground/70">Msaken Sousse, Tunisie</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
