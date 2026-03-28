import { useReducedMotion } from 'framer-motion'

export function useFadeInUpMotion() {
  const prefersReducedMotion = useReducedMotion()

  return {
    initial: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 20 },
    whileInView: prefersReducedMotion
      ? { opacity: 1 }
      : { opacity: 1, y: 0 },
    transition: prefersReducedMotion
      ? { duration: 0.2 }
      : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  }
}

export const viewportOnce = { once: true, margin: '-40px' }
