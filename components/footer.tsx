import Link from "next/link"
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

const services = [
  { name: "Derecho Civil", href: "#servicios" },
  { name: "Derecho Mercantil", href: "#servicios" },
  { name: "Derecho Laboral", href: "#servicios" },
  { name: "Derecho Penal", href: "#servicios" },
  { name: "Derecho Corporativo", href: "#servicios" },
  { name: "Derecho Fiscal", href: "#servicios" },
]

const links = [
  { name: "Inicio", href: "#inicio" },
  { name: "Nosotros", href: "#nosotros" },
  { name: "Equipo", href: "#equipo" },
  { name: "Casos de Éxito", href: "#casos" },
  { name: "Noticias", href: "#noticias" },
  { name: "Contacto", href: "#contacto" },
]

const socials = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span className="font-serif text-2xl font-bold">
                Arvizu Escobedo
              </span>
              <span className="block text-xs tracking-widest uppercase opacity-80">
                y Asociados
              </span>
            </div>
            <p className="text-sm opacity-80 leading-relaxed mb-6">
              Más de 20 años brindando servicios legales de excelencia. 
              Su confianza es nuestro mayor compromiso.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Servicios</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Enlaces</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li>
                Av. Paseo de la Reforma 505<br />
                Col. Cuauhtémoc, CDMX
              </li>
              <li>
                <Link href="tel:+525512345678" className="hover:opacity-100">
                  +52 (55) 1234-5678
                </Link>
              </li>
              <li>
                <Link href="mailto:contacto@arvizuescobedo.com" className="hover:opacity-100">
                  contacto@arvizuescobedo.com
                </Link>
              </li>
              <li>
                Lun - Vie: 9:00 - 18:00<br />
                Sábados: 9:00 - 14:00
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-70">
            <p>
              © {new Date().getFullYear()} Arvizu Escobedo y Asociados. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="hover:opacity-100">
                Aviso de Privacidad
              </Link>
              <Link href="#" className="hover:opacity-100">
                Términos y Condiciones
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
