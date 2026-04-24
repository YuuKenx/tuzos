import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CategoriasSection } from "@/components/categorias-section"
import { ActividadesSection } from "@/components/actividades-section"
import { ConvocatoriasSection } from "@/components/convocatorias-section"
import { SobreNosotrosSection } from "@/components/sobre-nosotros-section"
import { ContactoSection } from "@/components/contacto-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <CategoriasSection />
      <ActividadesSection />
      <ConvocatoriasSection />
      <SobreNosotrosSection />
      <ContactoSection />
      <Footer />
    </main>
  )
}
