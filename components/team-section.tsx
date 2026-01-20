import Image from "next/image"
import { Linkedin, Mail } from "lucide-react"
import Link from "next/link"

const team = [
  {
    name: "Lic. Roberto Arvizu García",
    role: "Socio Fundador",
    specialty: "Derecho Civil y Mercantil",
    image: "/images/team-1.jpg",
    bio: "Más de 25 años de experiencia en litigio civil y mercantil. Egresado de la UNAM con maestría en Derecho Privado.",
    linkedin: "#",
    email: "rarvizu@arvizuescobedo.com",
  },
  {
    name: "Lic. María Elena Escobedo",
    role: "Socia Directora",
    specialty: "Derecho Corporativo",
    image: "/images/team-2.jpg",
    bio: "Especialista en gobierno corporativo y fusiones. Certificada en compliance internacional con más de 20 años de experiencia.",
    linkedin: "#",
    email: "mescobedo@arvizuescobedo.com",
  },
  {
    name: "Lic. Carlos Mendoza Ruiz",
    role: "Socio Senior",
    specialty: "Derecho Penal",
    image: "/images/team-3.jpg",
    bio: "Experto en defensa penal y amparos. Ha llevado más de 2,000 casos penales con una tasa de éxito del 95%.",
    linkedin: "#",
    email: "cmendoza@arvizuescobedo.com",
  },
  {
    name: "Lic. Ana Sofía Torres",
    role: "Asociada Senior",
    specialty: "Derecho Laboral",
    image: "/images/team-4.jpg",
    bio: "Especialista en relaciones laborales y negociación colectiva. Asesora a empresas nacionales e internacionales.",
    linkedin: "#",
    email: "atorres@arvizuescobedo.com",
  },
]

export function TeamSection() {
  return (
    <section id="equipo" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary-foreground text-sm font-medium rounded-full mb-4">
            Profesionales
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Nuestro Equipo
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Contamos con un equipo de abogados altamente calificados y comprometidos 
            con brindar la mejor representación legal.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="group relative"
            >
              {/* Image Container */}
              <div className="relative h-80 rounded-xl overflow-hidden mb-4">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-3">
                    <Link
                      href={member.linkedin}
                      className="p-3 rounded-full bg-card/20 hover:bg-card/30 transition-colors text-card"
                      aria-label={`LinkedIn de ${member.name}`}
                    >
                      <Linkedin className="h-5 w-5" />
                    </Link>
                    <Link
                      href={`mailto:${member.email}`}
                      className="p-3 rounded-full bg-card/20 hover:bg-card/30 transition-colors text-card"
                      aria-label={`Email de ${member.name}`}
                    >
                      <Mail className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground">
                  {member.name}
                </h3>
                <p className="text-secondary-foreground font-medium text-sm mb-1">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm mb-3">
                  {member.specialty}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center p-8 rounded-xl bg-muted/50">
          <p className="text-foreground font-medium mb-2">
            Además contamos con más de 45 abogados asociados
          </p>
          <p className="text-muted-foreground">
            Especializados en todas las áreas del derecho para atender cualquier necesidad legal.
          </p>
        </div>
      </div>
    </section>
  )
}
