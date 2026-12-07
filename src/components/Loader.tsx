import { useEffect, useRef, useState } from 'react'
import CountUp from './react-bits/CountUp'
import { profile } from '../data/profile'

interface LoaderProps {
  onDone: () => void
}

/**
 * Short intro loader: 0-100% counter, phir "Welcome".
 * Total time ~1.3s (max 1.5s), reduced-motion par turant Welcome.
 */
export default function Loader({ onDone }: LoaderProps) {
  const [phase, setPhase] = useState<'counting' | 'welcome'>('counting')
  const doneRef = useRef(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) return undefined
    const timer = window.setTimeout(() => setPhase('welcome'), 150)
    return () => window.clearTimeout(timer)
  }, [])

  // Safety fallback: CountUp ka onEnd kisi reason se na aaye to bhi
  // loader 1.5s se zyada kabhi nahi rukega.
  useEffect(() => {
    if (phase !== 'counting') return undefined
    const timer = window.setTimeout(() => setPhase('welcome'), 1150)
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase !== 'welcome' || doneRef.current) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(
      () => {
        doneRef.current = true
        onDone()
      },
      reduced ? 200 : 350,
    )
    return () => window.clearTimeout(timer)
  }, [phase, onDone])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="px-6 text-center">
        {phase === 'counting' ? (
          <>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
              Loading
            </p>
            <CountUp
              to={100}
              from={0}
              duration={1}
              trigger="load"
              suffix="%"
              className="mt-3 block font-display text-6xl font-bold text-accent"
              onEnd={() => setPhase('welcome')}
            />
          </>
        ) : (
          <>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              {profile.logo}
            </p>
            <p className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              Welcome
            </p>
          </>
        )}
      </div>
    </div>
  )
}
