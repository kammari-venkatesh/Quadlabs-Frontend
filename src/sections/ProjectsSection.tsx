import { motion } from 'framer-motion'
import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { projects } from '../pages/portfolioData'
import { useFadeInUpMotion, viewportOnce } from '../hooks/useFadeInUp'

export function ProjectsSection() {
  const titleMotion = useFadeInUpMotion()

  return (
    <Section id="projects" className="scroll-mt-20 py-20 sm:py-24">
      <motion.h2
        className="mb-12 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl"
        initial={titleMotion.initial}
        whileInView={titleMotion.whileInView}
        viewport={viewportOnce}
        transition={titleMotion.transition}
      >
        Selected{' '}
        <span className="font-serif text-4xl italic text-white sm:text-5xl">works</span>
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}
