import { useEffect, useState } from 'react'
import PillNav from './react-bits/PillNav'
import { navItems, profile } from '../data/profile'

export default function Navbar() {
  const [activeHref, setActiveHref] = useState(navItems[0].href)
  const [hasResume, setHasResume] = useState(false)

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Resume button tabhi dikhega jab public/resume.pdf file sach me present ho.
  useEffect(() => {
    let cancelled = false
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((response) => {
        const type = response.headers.get('content-type') ?? ''
        if (!cancelled) setHasResume(response.ok && type.includes('pdf'))
      })
      .catch(() => {
        if (!cancelled) setHasResume(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <header className="sticky top-3 z-50 px-3 [overflow-x:clip] sm:px-4">
      <div className="mx-auto flex w-full max-w-[1100px] items-center gap-3">
        <a
          href="#top"
          aria-label={`${profile.name} — back to top`}
          className="shrink-0 whitespace-nowrap font-display text-base font-semibold text-ink sm:text-lg"
        >
          Samad<span className="text-accent">.</span>sec
        </a>
        <div className="min-w-0 flex-1">
          <PillNav
            logo={
              <span className="font-mono text-sm font-bold text-accent">
                {profile.initials}
              </span>
            }
            logoAlt={profile.name}
            logoHref="#top"
            items={navItems}
            activeHref={activeHref}
            theme="dark"
            layout="split"
            size="md"
            surface="glass"
            itemStyle="pill"
            highlightColor="#3DDC97"
            highlightTextColor="#07090D"
            textColor="#E6EDF3"
            ariaLabel="Primary"
          />
        </div>
        {hasResume && (
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 rounded-full border border-accent/50 bg-accent/10 px-5 py-2.5 text-sm font-semibold text-accent transition hover:bg-accent hover:text-bg sm:inline-block"
          >
            Resume ↗
          </a>
        )}
      </div>
    </header>
  )
}
