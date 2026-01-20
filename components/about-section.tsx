import Image from "next/image"
import { Scale, Shield, Users, Award } from "lucide-react"

const stats = [
  { number: "20+", label: "Años de Experiencia" },
  { number: "5,000+", label: "Casos Resueltos" },
  { number: "98%", label: "Casos Ganados" },
  { number: "50+", label: "Abogados Especializados" },
]

const values = [
  {
    icon: Scale,
    title: "Integridad",
    description: "Actuamos con ética y transparencia en cada caso.",
  },
  {
    icon: Shield,
    title: "Compromiso",
    description: "Defendemos sus derechos con dedicación absoluta.",
  },
  {
    icon: Users,
    title: "Cercanía",
    description: "Acompañamiento personalizado en todo momento.",
  },
  {
    icon: Award,
    title: "Excelencia",
    description: "Resultados de calidad que superan expectativas.",
  },
]

export function AboutSection() {
  return (
    <section id="nosotros" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary-foreground text-sm font-medium rounded-full mb-4">
            Conócenos
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Sobre Nosotros
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Somos un despacho jurídico líder, comprometido con la justicia y la defensa de sus derechos.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="/images/about.jpg"
                alt="Nuestro equipo de abogados"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
              <div className="text-4xl font-serif font-bold">20+</div>
              <div className="text-sm opacity-90">Años de Trayectoria</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6">
              Una Tradición de Excelencia Legal
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Fundado en 2004, Arvizu Escobedo y Asociados se ha consolidado como uno de los 
              despachos jurídicos más prestigiosos de México. Nuestra misión es brindar 
              asesoría legal de la más alta calidad, con un enfoque centrado en las 
              necesidades de nuestros clientes.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Contamos con un equipo multidisciplinario de abogados especializados en 
              diversas áreas del derecho, lo que nos permite ofrecer soluciones integrales 
              y efectivas para casos de cualquier complejidad.
            </p>

            {/* Values Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex items-start gap-3 p-4 rounded-lg bg-muted/50"
                >
                  <div className="p-2 rounded-lg bg-secondary/20">
                    <value.icon className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-8 rounded-xl bg-card border border-border"
            >
              <div className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
