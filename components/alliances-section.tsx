import { Building2, Globe, Handshake, Scale, Award, Users } from "lucide-react"

const alliances = [
  {
    name: "Colegio de Abogados de México",
    description: "Miembro activo desde 2005",
    icon: Scale,
  },
  {
    name: "Barra Mexicana de Abogados",
    description: "Socio corporativo",
    icon: Award,
  },
  {
    name: "ANADE",
    description: "Asociación Nacional de Abogados de Empresa",
    icon: Building2,
  },
  {
    name: "International Bar Association",
    description: "Miembro internacional",
    icon: Globe,
  },
  {
    name: "UNAM - Facultad de Derecho",
    description: "Convenio de colaboración académica",
    icon: Users,
  },
  {
    name: "Cámaras de Comercio",
    description: "Alianzas estratégicas empresariales",
    icon: Handshake,
  },
]

const benefits = [
  "Acceso a red internacional de abogados especializados",
  "Actualización constante en reformas legales",
  "Colaboración en casos transfronterizos",
  "Recursos y herramientas de vanguardia",
  "Formación continua de nuestro equipo",
  "Mejores prácticas internacionales",
]

export function AlliancesSection() {
  return (
    <section id="alianzas" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary-foreground text-sm font-medium rounded-full mb-4">
            Colaboraciones
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Alianzas Estratégicas
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Mantenemos alianzas con las organizaciones más prestigiosas del sector 
            legal para ofrecer un servicio de clase mundial.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Alliances Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {alliances.map((alliance) => (
              <div
                key={alliance.name}
                className="p-6 rounded-xl bg-card border border-border hover:border-secondary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="p-3 rounded-lg bg-secondary/10 w-fit mb-4">
                  <alliance.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  {alliance.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {alliance.description}
                </p>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="bg-primary rounded-2xl p-8 lg:p-10 text-primary-foreground">
            <h3 className="font-serif text-2xl font-bold mb-6">
              Beneficios de Nuestras Alianzas
            </h3>
            <p className="opacity-90 mb-8 leading-relaxed">
              Nuestras alianzas estratégicas nos permiten ofrecer un servicio integral 
              y de calidad superior, con acceso a recursos y expertise a nivel global.
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-secondary shrink-0" />
                  <span className="opacity-90">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
