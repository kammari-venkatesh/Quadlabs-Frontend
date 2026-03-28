export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl: string
}

export interface Service {
  id: string
  title: string
  description: string
}

export interface WorkStep {
  id: string
  index: string
  title: string
  description: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface ContactLink {
  id: string
  label: string
  value: string
  href: string
}
