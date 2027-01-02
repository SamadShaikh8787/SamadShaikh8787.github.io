import { useState } from 'react'
import AnimatedContent from './react-bits/AnimatedContent'
import { profile, projects, type LabProject } from '../data/profile'

function ProjectCard({
  project,
  index,
}: {
  project: LabProject
  index: number
}) {
  const [expanded, setExpanded] = useState(false)
  const number = String(index + 1).padStart(2, '0')
  const panelId = `work-${number}-details`

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((value) => !value)}
        className="group cover-grid block w-full bg-[#0B1018] px-6 py-8 text-left transition hover:bg-[#0D1420] sm:px-8"
      >
        <span className="cover-number block font-display text-6xl font-bold leading-none transition-transform duration-300 group-hover:-translate-y-1 sm:text-7xl">
          {number}
        </span>
        <span className="mt-5 block font-display text-2xl font-semibold leading-tight sm:text-3xl">
          {project.title}
        </span>
        <span className="mt-3 block font-mono text-xs uppercase tracking-widest text-accent">
          {expanded ? 'Tap to hide details' : 'Tap for details'}
        </span>
      </button>

      {project.demo && (
        <div className="flex gap-6 border-t border-border px-6 py-4 text-sm font-semibold text-accent sm:px-8">
          <a href={project.demo}>Open demo →</a>
          <a href="https://github.com/SamadShaikh8787/SamadShaikh8787.github.io/tree/main/public/exercise-labs">GitHub source</a>
        </div>
      )}
      {expanded && (
        <div id={panelId} className="border-t border-border px-6 py-6 sm:px-8">
          <p className="leading-relaxed text-muted">{project.description}</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest text-accent">
            {project.defenceLabel}
          </p>
          <p className="mt-1.5 leading-relaxed text-ink/90">{project.defence}</p>
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-border/60">
      <div className="mx-auto w-full max-w-[1100px] px-5 py-16 sm:px-6 lg:py-20">
        <AnimatedContent trigger="scroll" distance={16} duration={0.5} threshold={0.4}>
          <p className="font-mono text-sm text-accent">[03]</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            My Work
          </h2>
        </AnimatedContent>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <AnimatedContent
              key={project.title}
              trigger="scroll"
              distance={24}
              duration={0.55}
              delay={(index % 2) * 0.08}
              threshold={0.12}
            >
              <ProjectCard project={project} index={index} />
            </AnimatedContent>
          ))}
        </div>

        <p className="mt-6 inline-block rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted sm:text-sm">
          {profile.projectsNote}
        </p>
      </div>
    </section>
  )
}
