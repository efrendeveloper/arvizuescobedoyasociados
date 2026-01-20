import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

const news = [
  {
    title: "Reforma al Código Civil: Lo que debes saber",
    excerpt: "Analizamos las principales modificaciones a la legislación civil que entraron en vigor este año y cómo afectan los procesos legales.",
    date: "15 Enero 2026",
    category: "Derecho Civil",
    image: "/images/gallery-2.jpg",
    slug: "#",
  },
  {
    title: "Nuevas regulaciones laborales para 2026",
    excerpt: "Las empresas deberán adaptarse a las nuevas disposiciones en materia laboral. Te explicamos los cambios más importantes.",
    date: "10 Enero 2026",
    category: "Derecho Laboral",
    image: "/images/gallery-3.jpg",
    slug: "#",
  },
  {
    title: "Protección de datos personales en empresas",
    excerpt: "Guía completa sobre las obligaciones de las empresas en materia de protección de datos según la legislación vigente.",
    date: "5 Enero 2026",
    category: "Derecho Corporativo",
    image: "/images/gallery-4.jpg",
    slug: "#",
  },
]

export function NewsSection() {
  return (
    <section id="noticias" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary-foreground text-sm font-medium rounded-full mb-4">
              Actualidad
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground text-balance">
              Noticias y Artículos
            </h2>
          </div>
          <Button variant="outline" asChild className="bg-transparent">
            <Link href="#" className="gap-2">
              Ver todas las noticias
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((article) => (
            <article
              key={article.title}
              className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <Link href={article.slug} className="block relative h-48 overflow-hidden">
                <Image
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                    {article.category}
                  </span>
                </div>
              </Link>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                  <Calendar className="h-4 w-4" />
                  {article.date}
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  <Link href={article.slug}>
                    {article.title}
                  </Link>
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {article.excerpt}
                </p>
                <Link
                  href={article.slug}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                >
                  Leer más <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
