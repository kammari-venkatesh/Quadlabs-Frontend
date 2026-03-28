import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { ServiceCard } from '../components/ServiceCard'
import { services } from '../pages/portfolioData'
import { useFadeInUpMotion, viewportOnce } from '../hooks/useFadeInUp'

export function ServicesSection() {
  const titleMotion = useFadeInUpMotion()

  return (
    <Section id="services" className="scroll-mt-20 py-20 sm:py-24">
      <motion.h2
        className="mb-12 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl"
        initial={titleMotion.initial}
        whileInView={titleMotion.whileInView}
        viewport={viewportOnce}
        transition={titleMotion.transition}
      >
        What I{' '}
        <span className="font-serif text-4xl italic text-white sm:text-5xl">offer</span>
      </motion.h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </Section>
  )
}
