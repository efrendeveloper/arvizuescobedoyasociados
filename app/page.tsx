import { Header } from "@/components/header"
import { HeroCarousel } from "@/components/hero-carousel"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { TeamSection } from "@/components/team-section"
import { GallerySection } from "@/components/gallery-section"
import { AlliancesSection } from "@/components/alliances-section"
import { SuccessCasesSection } from "@/components/success-cases-section"
import { NewsSection } from "@/components/news-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { ChatAssistant } from "@/components/chat-assistant"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroCarousel />
      <AboutSection />
      <ServicesSection />
      <TeamSection />
      <GallerySection />
      <AlliancesSection />
      <SuccessCasesSection />
      <NewsSection />
      <ContactSection />
      <Footer />
      
      {/* Floating Elements */}
      <ChatAssistant />
      <WhatsAppButton />
    </main>
  )
}
