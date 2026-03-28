import type { ContactLink, FAQItem, Project, Service, WorkStep } from '../types'

export const projects: Project[] = [
  {
    id: '1',
    title: 'E‑commerce Dashboard',
    description:
      'Real-time analytics and inventory management for a mid-size retail brand.',
    techStack: ['React', 'TypeScript', 'TanStack Query', 'Tailwind CSS'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
  },
  {
    id: '2',
    title: 'SaaS Marketing Site',
    description:
      'High-conversion landing pages with CMS-driven content and A/B-tested CTAs.',
    techStack: ['Next.js', 'TypeScript', 'Framer Motion', 'Vercel'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
  },
  {
    id: '3',
    title: 'Design System Library',
    description:
      'Reusable UI primitives and documentation for a distributed product team.',
    techStack: ['React', 'Storybook', 'TypeScript', 'CSS Modules'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
  },
]

export const services: Service[] = [
  {
    id: 's1',
    title: 'React Web Apps',
    description:
      'Production-ready SPAs and internal tools with routing, state, and testing.',
  },
  {
    id: 's2',
    title: 'Landing Page Development',
    description:
      'Fast, responsive marketing pages tuned for clarity and conversion.',
  },
  {
    id: 's3',
    title: 'UI to Code (Figma / Framer)',
    description:
      'Pixel-faithful implementation from your design files into React components.',
  },
  {
    id: 's4',
    title: 'Performance Optimization',
    description:
      'Core Web Vitals, bundle splitting, caching, and measurable load-time wins.',
  },
]

export const workSteps: WorkStep[] = [
  {
    id: 'w1',
    index: '01',
    title: 'Understand Requirements',
    description:
      'Align on goals, constraints, and success metrics before writing code.',
  },
  {
    id: 'w2',
    index: '02',
    title: 'Development',
    description:
      'Iterative builds with clear milestones, reviews, and accessible UI.',
  },
  {
    id: 'w3',
    index: '03',
    title: 'Optimization',
    description:
      'Profiling, lazy loading, and polish so the experience feels instant.',
  },
  {
    id: 'w4',
    index: '04',
    title: 'Delivery',
    description:
      'Handoff, documentation, and support for a smooth launch.',
  },
]

export const faqItems: FAQItem[] = [
  {
    id: 'f1',
    question: 'What kinds of projects do you take on?',
    answer:
      'I focus on React and TypeScript frontends: dashboards, marketing sites, design systems, and performance work. I do not build backends or mobile apps.',
  },
  {
    id: 'f2',
    question: 'How long does a typical engagement take?',
    answer:
      'Small landing pages may take one to two weeks. Larger apps depend on scope; I will give a timeline after a short discovery call.',
  },
  {
    id: 'f3',
    question: 'Do you work with existing codebases?',
    answer:
      'Yes. I can join an ongoing team, follow your patterns, and ship features or refactors with minimal disruption.',
  },
  {
    id: 'f4',
    question: 'What is the first step to work together?',
    answer:
      'Send a message with your goals and timeline. We will schedule a call to see if there is a fit and outline next steps.',
  },
]

export const contactLinks: ContactLink[] = [
  {
    id: 'c1',
    label: 'Email',
    value: 'hello@example.com',
    href: 'mailto:hello@example.com',
  },
  {
    id: 'c2',
    label: 'GitHub',
    value: 'github.com/yourusername',
    href: 'https://github.com',
  },
  {
    id: 'c3',
    label: 'LinkedIn',
    value: 'linkedin.com/in/yourprofile',
    href: 'https://linkedin.com',
  },
]
