import { motion } from 'framer-motion'
import type { Project } from '../types'
import { useFadeInUpMotion, viewportOnce } from '../hooks/useFadeInUp'

type ProjectCardProps = {
  project: Project
  index: number
}

function ExternalIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const motionProps = useFadeInUpMotion()

  return (
    <motion.article
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/80 bg-surface"
      initial={motionProps.initial}
      whileInView={motionProps.whileInView}
      viewport={viewportOnce}
      transition={{ ...motionProps.transition, delay: index * 0.08 }}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black" />
        <div className="absolute inset-0 flex items-center justify-center opacity-40">
          <span className="text-4xl font-bold text-zinc-700">{index + 1}</span>
        </div>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-600 bg-black/50 text-white backdrop-blur-sm transition hover:border-accent hover:text-accent"
          aria-label={`Open live demo: ${project.title}`}
        >
          <ExternalIcon />
        </a>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-white">{project.title}</h3>
        <p className="text-sm leading-relaxed text-zinc-400">{project.description}</p>
        <ul className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-zinc-700 bg-zinc-900/80 px-2.5 py-0.5 text-xs text-zinc-300"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 underline-offset-4 hover:text-white hover:underline"
          >
            GitHub
            <ExternalIcon className="opacity-70" />
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-[#ff6a33]"
          >
            Live demo
            <ExternalIcon />
          </a>
        </div>
      </div>
    </motion.article>
  )
}
