"use client"

import { useState } from "react"
import { Quote, ChevronLeft, ChevronRight, Building2, Briefcase, Users, Scale } from "lucide-react"

const cases = [
  {
    icon: Building2,
    category: "Derecho Corporativo",
    title: "Fusión Empresarial Exitosa",
    description: "Asesoramos la fusión de dos empresas líderes del sector farmacéutico, logrando una integración sin conflictos legales y optimización fiscal.",
    result: "$50M en valor protegido",
    client: "Empresa Farmacéutica Líder",
  },
  {
    icon: Briefcase,
    category: "Derecho Mercantil",
    title: "Recuperación de Activos",
    description: "Logramos la recuperación total de activos comerciales en un caso de incumplimiento contractual a favor de nuestro cliente.",
    result: "100% de activos recuperados",
    client: "Grupo Industrial del Norte",
  },
  {
    icon: Users,
    category: "Derecho Laboral",
    title: "Defensa Colectiva",
    description: "Representamos exitosamente a una empresa en un conflicto laboral colectivo, alcanzando un acuerdo favorable para todas las partes.",
    result: "Acuerdo sin huelga",
    client: "Empresa Manufacturera",
  },
  {
    icon: Scale,
    category: "Derecho Civil",
    title: "Sucesión Testamentaria",
    description: "Resolvimos un complejo caso de sucesión testamentaria que involucraba múltiples propiedades y beneficiarios internacionales.",
    result: "Patrimonio protegido",
    client: "Familia Empresaria",
  },
]

const testimonials = [
  {
    text: "El equipo de Arvizu Escobedo y Asociados demostró un profesionalismo excepcional. Gracias a su asesoría, nuestra empresa pudo sortear una situación legal compleja con resultados favorables.",
    author: "Carlos Hernández",
    position: "CEO, Grupo Industrial del Norte",
  },
  {
    text: "La atención personalizada y el conocimiento profundo del derecho mercantil nos dio la confianza necesaria. Los recomiendo ampliamente.",
    author: "María Fernanda López",
    position: "Directora Legal, TechMex SA",
  },
  {
    text: "Llevaron mi caso de divorcio con sensibilidad y profesionalismo. Siempre estuvieron disponibles para resolver mis dudas y proteger mis intereses.",
    author: "Roberto Martínez",
    position: "Cliente particular",
  },
]

export function SuccessCasesSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="casos" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary-foreground text-sm font-medium rounded-full mb-4">
            Resultados
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Casos de Éxito
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nuestra trayectoria está respaldada por miles de casos resueltos 
            exitosamente. Aquí algunos ejemplos de nuestro trabajo.
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {cases.map((caseItem) => (
            <div
              key={caseItem.title}
              className="p-6 lg:p-8 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-secondary/10">
                  <caseItem.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <span className="text-sm text-secondary-foreground font-medium">
                    {caseItem.category}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-foreground mt-1 mb-3">
                    {caseItem.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {caseItem.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-sm text-muted-foreground">
                      {caseItem.client}
                    </span>
                    <span className="text-sm font-semibold text-primary">
                      {caseItem.result}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="relative bg-primary rounded-2xl p-8 lg:p-12">
          <Quote className="absolute top-8 left-8 h-12 w-12 text-primary-foreground/20" />
          
          <div className="max-w-3xl mx-auto text-center">
            <div className="min-h-[200px] flex items-center justify-center">
              <div>
                <p className="text-primary-foreground text-lg lg:text-xl leading-relaxed mb-8">
                  {testimonials[currentTestimonial].text}
                </p>
                <div>
                  <p className="text-primary-foreground font-semibold">
                    {testimonials[currentTestimonial].author}
                  </p>
                  <p className="text-primary-foreground/70 text-sm">
                    {testimonials[currentTestimonial].position}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors text-primary-foreground"
                aria-label="Testimonio anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentTestimonial
                        ? "bg-secondary w-6"
                        : "bg-primary-foreground/30"
                    }`}
                    aria-label={`Ir a testimonio ${index + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors text-primary-foreground"
                aria-label="Siguiente testimonio"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
