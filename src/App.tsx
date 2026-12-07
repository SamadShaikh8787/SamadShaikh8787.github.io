import { useCallback, useEffect, useRef, useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import SocialRail from './components/SocialRail'
import Hero from './components/Hero'
import ToolsStrip from './components/ToolsStrip'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Contact from './components/Contact'
import { profile } from './data/profile'

const LOADER_SEEN_KEY = 'samad-portfolio-loader-seen'

export default function App() {
  const progressRef = useRef<HTMLDivElement>(null)
  const [loading, setLoading] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(LOADER_SEEN_KEY) !== '1'
    } catch {
      return true
    }
  })

  const finishLoading = useCallback(() => {
    try {
      sessionStorage.setItem(LOADER_SEEN_KEY, '1')
    } catch {
      // storage unavailable — loader sirf is visit par skip nahi hoga, koi error nahi
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  // Scroll progress bar (upar wali patli green line) — scroll ke saath badhti hai
  useEffect(() => {
    if (loading) return undefined
    const onScroll = () => {
      const el = progressRef.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      el.style.transform = `scaleX(${progress})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [loading])

  if (loading) {
    return <Loader onDone={finishLoading} />
  }

  return (
    <div className="relative min-h-screen font-body text-ink antialiased">
      {/*
        FIXED background photo (public/hero-banner.jpg):
        - position: fixed hai, isliye scroll karne par photo move nahi hoti,
          sirf upar ka content scroll hota hai.
        - Opacity zyada rakhi hai taaki photo saaf dikhe; upar halka dark
          gradient hai taaki text padhne me aasan rahe.
      */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <img
          src="/hero-banner.jpg"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[68%_center] opacity-100"
          style={{ filter: 'brightness(1.15) saturate(1.1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/75 via-bg/40 to-bg/5" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg/50" />
      </div>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left bg-accent"
        style={{ transform: 'scaleX(0)' }}
      />

      <div className="relative z-10">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-bg"
        >
          Skip to content
        </a>
        <Navbar />
        <SocialRail />
        <main>
          <Hero />
          <ToolsStrip />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Contact />
        </main>
        <footer className="border-t border-border/60">
          <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-2 px-5 py-6 font-mono text-xs text-muted sm:px-6">
            <span>
              Designed &amp; built by {profile.name} · ©{' '}
              {new Date().getFullYear()}
            </span>
            <span>{profile.headline}</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
