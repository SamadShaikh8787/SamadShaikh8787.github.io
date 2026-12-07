import type { ReactNode } from 'react'
import AnimatedContent from './react-bits/AnimatedContent'
import SpotlightCard from './react-bits/SpotlightCard'
import { capabilities, skills } from '../data/profile'

const tileIcons: Record<string, ReactNode> = {
  VAPT: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  'Web Security': (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z" />
    </>
  ),
  Recon: (
    <>
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <path d="M12 12l5-5M8.5 8.5a5 5 0 000 7M15.5 8.5a5 5 0 010 7M5.8 5.8a9 9 0 000 12.4M18.2 5.8a9 9 0 010 12.4" />
    </>
  ),
  'Network Security': (
    <>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="19" r="2.2" />
      <circle cx="19" cy="19" r="2.2" />
      <path d="M12 7.2V12l-5.2 5M12 12l5.2 5" />
    </>
  ),
  'SOC Monitoring': (
    <>
      <path d="M3 12h4l2.5-6 4 12 2.5-6h5" />
    </>
  ),
  'Red Team Basics': (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </>
  ),
  'Python and Bash': (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9l3 3-3 3M12.5 15H17" />
    </>
  ),
  'Kali Linux': (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M2 20h20" />
      <path d="M7 9.5l2.5 2.5L7 14.5" />
    </>
  ),
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-border/60">
      <div className="mx-auto w-full max-w-[1100px] px-5 py-16 sm:px-6 lg:py-20">
        <AnimatedContent trigger="scroll" distance={16} duration={0.5} threshold={0.4}>
          <p className="font-mono text-sm text-accent">[02]</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            Capabilities
          </h2>
        </AnimatedContent>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {capabilities.map((title, index) => (
            <AnimatedContent
              key={title}
              trigger="scroll"
              distance={20}
              duration={0.5}
              delay={(index % 4) * 0.06}
              threshold={0.15}
            >
              <SpotlightCard
                spotlightColor="#3DDC97"
                spotlightSize={220}
                intensity={0.14}
                className="h-full"
                style={{ borderRadius: 16, backgroundColor: '#0F141C' }}
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                  aria-hidden="true"
                >
                  {tileIcons[title]}
                </svg>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug sm:text-lg">
                  {title}
                </h3>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((category) => (
            <div key={category.title}>
              <h3 className="font-display text-base font-semibold">
                {category.title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
