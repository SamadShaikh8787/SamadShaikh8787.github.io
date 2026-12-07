import { useEffect, useState } from 'react'
import DotGrid from './react-bits/DotGrid'
import RotatingText from './react-bits/RotatingText'
import SplitText from './react-bits/SplitText'
import { profile } from '../data/profile'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(query.matches)
    const listener = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener('change', listener)
    return () => query.removeEventListener('change', listener)
  }, [])
  return reduced
}

export default function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden">
      {/* One subtle animated background only */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <DotGrid
          dotSize={3}
          gap={26}
          baseColor="#1E2937"
          activeColor="#3DDC97"
          proximity={120}
          strength={0.6}
          opacity={0.45}
          mouseInteraction={!reduced}
          clickShock={false}
          paused={reduced}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1100px] px-5 pb-16 pt-16 sm:px-6 lg:pb-20 lg:pt-24">
        <p className="font-mono text-sm text-accent sm:text-base">Hello! I&apos;m</p>

        {reduced ? (
          <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] sm:text-7xl">
            {profile.name}
          </h1>
        ) : (
          <SplitText
            text={profile.name}
            tag="h1"
            className="mt-3 font-display text-5xl font-bold leading-[1.05] text-ink sm:text-7xl"
            splitType="words"
            textAlign="left"
            trigger="load"
            delay={60}
            duration={0.7}
          />
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-lg text-muted">A</span>
          {reduced ? (
            <span className="rounded-xl border border-accent/40 bg-surface px-4 py-2 font-display text-lg font-semibold text-accent sm:text-xl">
              {profile.roles[0]}
            </span>
          ) : (
            <RotatingText
              texts={[...profile.roles]}
              rotationInterval={2400}
              splitBy="characters"
              mainClassName="inline-flex overflow-hidden rounded-xl border border-accent/40 bg-surface px-4 py-2 font-display text-lg font-semibold text-accent sm:text-xl"
            />
          )}
        </div>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#work"
            className="rounded-xl bg-accent px-6 py-3 font-semibold text-bg transition hover:brightness-110"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-border bg-surface px-6 py-3 font-semibold text-ink transition hover:border-accent/60"
          >
            Get in Touch
          </a>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
          {profile.heroStats.map((stat) => (
            <div key={stat.label} className="bg-surface px-5 py-5">
              <dd className="font-display text-2xl font-bold text-accent sm:text-3xl">
                {stat.value}
              </dd>
              <dt className="mt-1 font-mono text-xs uppercase tracking-widest text-muted">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>

        <p className="mt-4 font-mono text-xs text-muted">
          {profile.headline} · {profile.location}
        </p>
      </div>
    </section>
  )
}
