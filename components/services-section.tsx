"use client"

import { useState } from "react"
import { 
  Scale, 
  Briefcase, 
  Users, 
  Building2, 
  FileText, 
  Gavel,
  Home,
  Shield,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    icon: Scale,
    title: "Derecho Civil",
    description: "Contratos, sucesiones, testamentos, divorcios, custodia y pensión alimenticia.",
    details: [
      "Elaboración y revisión de contratos",
      "Juicios sucesorios",
      "Divorcios voluntarios y necesarios",
      "Custodia y pensión alimenticia",
      "Rectificación de actas"
    ]
  },
  {
    icon: Briefcase,
    title: "Derecho Mercantil",
    description: "Constitución de sociedades, contratos comerciales, propiedad intelectual.",
    details: [
      "Constitución de sociedades",
      "Fusiones y adquisiciones",
      "Contratos mercantiles",
      "Registro de marcas y patentes",
      "Comercio exterior"
    ]
  },
  {
    icon: Users,
    title: "Derecho Laboral",
    description: "Despidos, demandas laborales, contratos de trabajo y liquidaciones.",
    details: [
      "Demandas laborales",
      "Despidos injustificados",
      "Contratos individuales y colectivos",
      "Liquidaciones y finiquitos",
      "Asesoría a empresas"
    ]
  },
  {
    icon: Gavel,
    title: "Derecho Penal",
    description: "Defensa penal, amparos, delitos patrimoniales y contra la salud.",
    details: [
      "Defensa penal integral",
      "Juicios de amparo",
      "Delitos patrimoniales",
      "Delitos contra la salud",
      "Recursos y apelaciones"
    ]
  },
  {
    icon: Building2,
    title: "Derecho Corporativo",
    description: "Gobierno corporativo, compliance, reestructuraciones empresariales.",
    details: [
      "Gobierno corporativo",
      "Cumplimiento normativo (Compliance)",
      "Reestructuraciones corporativas",
      "Due diligence",
      "Secretaría corporativa"
    ]
  },
  {
    icon: FileText,
    title: "Derecho Fiscal",
    description: "Planeación fiscal, auditorías, controversias con el SAT.",
    details: [
      "Planeación fiscal estratégica",
      "Defensa fiscal",
      "Auditorías y revisiones",
      "Devolución de impuestos",
      "Recursos administrativos"
    ]
  },
  {
    icon: Home,
    title: "Derecho Inmobiliario",
    description: "Compraventa de inmuebles, arrendamientos, desarrollo inmobiliario.",
    details: [
      "Compraventa de bienes raíces",
      "Contratos de arrendamiento",
      "Desarrollo inmobiliario",
      "Regularización de predios",
      "Desalojos"
    ]
  },
  {
    icon: Shield,
    title: "Amparo y Constitucional",
    description: "Juicios de amparo, derechos humanos, controversias constitucionales.",
    details: [
      "Juicios de amparo",
      "Derechos humanos",
      "Controversias constitucionales",
      "Acciones de inconstitucionalidad",
      "Protección de garantías"
    ]
  },
]

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<number | null>(null)

  return (
    <section id="servicios" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary-foreground text-sm font-medium rounded-full mb-4">
            Áreas de Práctica
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Nuestros Servicios
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios legales especializados para atender 
            todas sus necesidades jurídicas con excelencia y profesionalismo.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative p-6 rounded-xl bg-card border border-border transition-all duration-300 cursor-pointer hover:shadow-xl hover:border-secondary/50 ${
                selectedService === index ? "ring-2 ring-secondary" : ""
              }`}
              onClick={() => setSelectedService(selectedService === index ? null : index)}
            >
              <div className="p-3 rounded-lg bg-secondary/10 w-fit mb-4 group-hover:bg-secondary/20 transition-colors">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {service.description}
              </p>
              
              {/* Expandable Details */}
              <div className={`overflow-hidden transition-all duration-300 ${
                selectedService === index ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
              }`}>
                <ul className="space-y-2 pt-4 border-t border-border">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-1 text-secondary-foreground text-sm font-medium mt-4 group-hover:gap-2 transition-all">
                Ver más <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Link href="#contacto">
              Solicitar Asesoría Legal
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
