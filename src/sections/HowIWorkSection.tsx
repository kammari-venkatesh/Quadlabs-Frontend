import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { workSteps } from '../pages/portfolioData'
import { useFadeInUpMotion, viewportOnce } from '../hooks/useFadeInUp'

export function HowIWorkSection() {
  const titleMotion = useFadeInUpMotion()
  const rowMotion = useFadeInUpMotion()

  return (
    <Section id="how-i-work" className="scroll-mt-20 py-20 sm:py-24">
      <motion.h2
        className="mb-14 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl"
        initial={titleMotion.initial}
        whileInView={titleMotion.whileInView}
        viewport={viewportOnce}
        transition={titleMotion.transition}
      >
        How I{' '}
        <span className="font-serif text-4xl italic text-white sm:text-5xl">work</span>
      </motion.h2>

      <div className="flex flex-col">
        {workSteps.map((step, index) => (
            <motion.div
              key={step.id}
              className="grid gap-6 border-t border-zinc-800 py-8 first:border-t-0 first:pt-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] sm:items-center sm:gap-8"
              initial={rowMotion.initial}
              whileInView={rowMotion.whileInView}
              viewport={viewportOnce}
              transition={{ ...rowMotion.transition, delay: index * 0.06 }}
            >
              <p className="text-base font-semibold text-white">{step.title}</p>
              <p className="text-sm leading-relaxed text-zinc-400 sm:text-center">
                {step.description}
              </p>
              <p className="text-3xl font-semibold tabular-nums text-white sm:text-4xl">
                {step.index}
              </p>
            </motion.div>
        ))}
      </div>
    </Section>
  )
}
