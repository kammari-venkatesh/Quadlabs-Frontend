import type { FormEvent } from 'react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../components/Button'
import { Section } from '../components/Section'
import { contactLinks } from '../pages/portfolioData'
import { useFadeInUpMotion, viewportOnce } from '../hooks/useFadeInUp'

const MAILTO = 'hello@example.com'

export function ContactSection() {
  const titleMotion = useFadeInUpMotion()
  const [sentHint, setSentHint] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const subject = encodeURIComponent('Portfolio inquiry')
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    window.location.href = `mailto:${MAILTO}?subject=${subject}&body=${body}`
    setSentHint(true)
  }

  return (
    <Section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/90 via-[#0a0a0a] to-black px-6 py-14 sm:px-10 lg:px-14">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"
          aria-hidden
        />

        <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.h2
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
              initial={titleMotion.initial}
              whileInView={titleMotion.whileInView}
              viewport={viewportOnce}
              transition={titleMotion.transition}
            >
              Let&apos;s{' '}
              <span className="font-serif text-4xl italic text-white sm:text-5xl lg:text-6xl">
                build something
              </span>
            </motion.h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
              Share a bit about your project and timeline. I typically reply within two
              business days.
            </p>

            <ul className="mt-10 space-y-4">
              {contactLinks.map((link) => (
                <li key={link.id}>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    {link.label}
                  </p>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm text-white underline-offset-4 hover:underline"
                  >
                    {link.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <motion.form
            className="flex flex-col gap-4"
            onSubmit={handleSubmit}
            initial={titleMotion.initial}
            whileInView={titleMotion.whileInView}
            viewport={viewportOnce}
            transition={{ ...titleMotion.transition, delay: 0.08 }}
          >
            <div>
              <label htmlFor="name" className="text-xs font-medium text-zinc-400">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className="mt-1.5 w-full rounded-xl border border-zinc-700 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-xs font-medium text-zinc-400">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-1.5 w-full rounded-xl border border-zinc-700 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-xs font-medium text-zinc-400">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="mt-1.5 w-full resize-y rounded-xl border border-zinc-700 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                placeholder="Tell me about your goals…"
              />
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button type="submit">Send message</Button>
              {sentHint ? (
                <span className="text-sm text-zinc-500">
                  Your mail client should open — if not, email {MAILTO} directly.
                </span>
              ) : null}
            </div>
          </motion.form>
        </div>
      </div>
    </Section>
  )
}
