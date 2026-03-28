import { motion } from 'framer-motion'
import type { Service } from '../types'
import { useFadeInUpMotion, viewportOnce } from '../hooks/useFadeInUp'

type ServiceCardProps = {
  service: Service
  index: number
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const motionProps = useFadeInUpMotion()

  return (
    <motion.div
      className="rounded-2xl border border-zinc-800/80 bg-surface-elevated p-6 transition hover:border-zinc-700"
      initial={motionProps.initial}
      whileInView={motionProps.whileInView}
      viewport={viewportOnce}
      transition={{ ...motionProps.transition, delay: index * 0.06 }}
    >
      <h3 className="text-base font-semibold text-white">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-zinc-400">{service.description}</p>
    </motion.div>
  )
}
