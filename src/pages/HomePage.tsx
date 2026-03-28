import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { ContactSection } from '../sections/ContactSection'
import { FAQSection } from '../sections/FAQSection'
import { HeroSection } from '../sections/HeroSection'
import { HowIWorkSection } from '../sections/HowIWorkSection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { ServicesSection } from '../sections/ServicesSection'

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ServicesSection />
        <HowIWorkSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
