import { useCallback, useEffect, useState } from 'react'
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

  if (loading) {
    return <Loader onDone={finishLoading} />
  }

  return (
    <div className="min-h-screen bg-bg font-body text-ink antialiased">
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
  )
}
