import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import type { FAQItem } from '../types'

type AccordionProps = {
  items: FAQItem[]
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <ul className="flex flex-col gap-3" role="list">
      {items.map((item) => {
        const isOpen = openId === item.id

        return (
          <li key={item.id} className="overflow-hidden rounded-xl border border-zinc-800 bg-surface-elevated">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-white transition hover:bg-zinc-900/50"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              id={`faq-trigger-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-lg leading-none text-zinc-400"
                aria-hidden
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
                  className="overflow-hidden border-t border-zinc-800/80"
                >
                  <p className="px-5 pb-4 pt-0 text-sm leading-relaxed text-zinc-400">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
