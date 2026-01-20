"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const gallery = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Recepción de nuestras oficinas",
    caption: "Recepción Principal"
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Sala de conferencias",
    caption: "Sala de Conferencias"
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Biblioteca jurídica",
    caption: "Biblioteca Jurídica"
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Oficina privada",
    caption: "Oficinas Ejecutivas"
  },
  {
    src: "/images/gallery-5.jpg",
    alt: "Reunión de equipo",
    caption: "Trabajo en Equipo"
  },
  {
    src: "/images/gallery-6.jpg",
    alt: "Lobby principal",
    caption: "Lobby Principal"
  },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section id="galeria" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary-foreground text-sm font-medium rounded-full mb-4">
            Instalaciones
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Nuestra Galería
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Conozca nuestras instalaciones modernas y equipadas para brindarle 
            el mejor servicio y atención personalizada.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {gallery.map((item, index) => (
            <button
              key={item.src}
              className={`group relative overflow-hidden rounded-xl cursor-pointer ${
                index === 0 ? "col-span-2 row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(index)}
            >
              <div className={`relative ${index === 0 ? "h-[400px] md:h-[500px]" : "h-48 md:h-64"}`}>
                <Image
                  src={item.src || "/placeholder.svg"}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-all duration-300 flex items-end">
                  <div className="p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-card font-medium">{item.caption}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 bg-primary/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-card/20 hover:bg-card/30 transition-colors text-card"
            onClick={() => setSelectedImage(null)}
            aria-label="Cerrar"
          >
            <X className="h-6 w-6" />
          </button>
          
          <div 
            className="relative max-w-4xl w-full max-h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={gallery[selectedImage].src || "/placeholder.svg"}
              alt={gallery[selectedImage].alt}
              width={1200}
              height={800}
              className="object-contain w-full h-auto max-h-[80vh] rounded-lg"
            />
            <p className="text-center text-card mt-4 font-medium">
              {gallery[selectedImage].caption}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
