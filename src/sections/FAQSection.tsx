import { motion } from 'framer-motion'
import { Accordion } from '../components/Accordion'
import { Section } from '../components/Section'
import { faqItems } from '../pages/portfolioData'
import { useFadeInUpMotion, viewportOnce } from '../hooks/useFadeInUp'

export function FAQSection() {
  const titleMotion = useFadeInUpMotion()

  return (
    <Section id="faq" className="scroll-mt-20 py-20 sm:py-24">
      <motion.h2
        className="mb-10 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl"
        initial={titleMotion.initial}
        whileInView={titleMotion.whileInView}
        viewport={viewportOnce}
        transition={titleMotion.transition}
      >
        Frequently asked{' '}
        <span className="font-serif text-4xl italic text-white sm:text-5xl">questions</span>
      </motion.h2>

      <Accordion items={faqItems} />
    </Section>
  )
}
