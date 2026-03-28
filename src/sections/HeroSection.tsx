import { motion } from 'framer-motion'
import { Button } from '../components/Button'
import { Section } from '../components/Section'
import { useFadeInUpMotion, viewportOnce } from '../hooks/useFadeInUp'

export function HeroSection() {
  const headline = useFadeInUpMotion()
  const sub = useFadeInUpMotion()
  const cta = useFadeInUpMotion()

  return (
    <Section id="hero" className="py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500"
          initial={headline.initial}
          whileInView={headline.whileInView}
          viewport={viewportOnce}
          transition={{ ...headline.transition, delay: 0 }}
        >
          Available for freelance
        </motion.p>

        <motion.h1
          className="text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          initial={headline.initial}
          whileInView={headline.whileInView}
          viewport={viewportOnce}
          transition={{ ...headline.transition, delay: 0.05 }}
        >
          I build{' '}
          <span className="text-zinc-400">fast, scalable</span>{' '}
          <span className="text-white">React web applications</span>
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400 sm:text-xl"
          initial={sub.initial}
          whileInView={sub.whileInView}
          viewport={viewportOnce}
          transition={{ ...sub.transition, delay: 0.12 }}
        >
          Frontend Developer specializing in React + TypeScript
        </motion.p>

        <motion.div
          className="mt-10 flex justify-center"
          initial={cta.initial}
          whileInView={cta.whileInView}
          viewport={viewportOnce}
          transition={{ ...cta.transition, delay: 0.18 }}
        >
          <Button href="#contact">Hire Me</Button>
        </motion.div>
      </div>
    </Section>
  )
}
