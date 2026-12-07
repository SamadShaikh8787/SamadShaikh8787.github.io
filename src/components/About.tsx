import AnimatedContent from './react-bits/AnimatedContent'
import ScrollReveal from './react-bits/ScrollReveal'
import { profile } from '../data/profile'

const rows = [
  { label: 'Base', value: profile.location, href: undefined },
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  {
    label: 'GitHub',
    value: 'github.com/SamadShaikh8787',
    href: profile.links.github,
  },
]

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-[1100px] px-5 py-16 sm:px-6 lg:py-20">
        <AnimatedContent trigger="scroll" distance={16} duration={0.5} threshold={0.4}>
          <p className="font-mono text-sm text-accent">[01]</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            About
          </h2>
        </AnimatedContent>

        <ScrollReveal
          enableBlur={false}
          baseOpacity={0.12}
          duration={0.5}
          containerClassName="mt-6 max-w-3xl"
          textClassName="text-base leading-relaxed text-ink sm:text-lg"
        >
          {profile.about}
        </ScrollReveal>

        <dl className="mt-10 overflow-hidden rounded-2xl border border-border">
          {rows.map((row, index) => (
            <div
              key={row.label}
              className={`flex flex-col gap-1 bg-surface px-5 py-4 sm:flex-row sm:items-center sm:gap-8 sm:px-6 ${
                index > 0 ? 'border-t border-border' : ''
              }`}
            >
              <dt className="w-24 shrink-0 font-mono text-xs uppercase tracking-widest text-accent">
                {row.label}
              </dt>
              <dd className="min-w-0 text-sm text-ink sm:text-base">
                {row.href ? (
                  <a
                    href={row.href}
                    {...(row.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                    className="break-all underline-offset-4 hover:text-accent hover:underline"
                  >
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
