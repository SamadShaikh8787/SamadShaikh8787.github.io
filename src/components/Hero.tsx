import { useEffect, useState } from 'react'
import DecryptedText from './react-bits/DecryptedText'
import { profile, role, roles } from '../data/profile'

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

const featured = [['mrrobot','Mr Robot CTF'], ['dvwa','DVWA'], ['redteamfundamentals','Red Team Fundamentals']]

export default function Hero() {
  const [light,toggle]=useState(()=>{try{return localStorage.getItem('theme')==='light'}catch{return false}})
  useEffect(()=>{document.documentElement.classList.toggle('light',light);try{localStorage.setItem('theme',light?'light':'dark')}catch{}},[light])
  const [stats, setStats] = useState({
    completedRoomsNumber: 13, rank: 'Top 35%', badgesNumber: 2, streak: 1,
    updated: '2026-12-31', rooms: featured,
  })
  useEffect(() => {
    const controller = new AbortController()
    async function refresh() {
      for (const url of ['/tryhackme.json', 'https://tryhackme.com/api/v2/public-profile?username=TheWhiteHunter']) {
        try {
          const res = await fetch(url, { signal: controller.signal, credentials: 'omit', cache: 'no-cache' })
          if (!res.ok) continue
          const json = await res.json()
          const d = json.data ?? json
          if (json.data && (d.username !== 'TheWhiteHunter' || d.isPrivateProfile)) continue
          if (![d.completedRoomsNumber,d.badgesNumber,d.streak].every(n => Number.isInteger(n) && n >= 0) || typeof d.rank !== 'string') continue
          const updated = json.data ? new Date().toISOString() : d.updated
          if (!Number.isFinite(Date.parse(updated))) continue
          setStats(old => ({
            completedRoomsNumber: d.completedRoomsNumber, rank: d.rank,
            badgesNumber: d.badgesNumber, streak: d.streak, updated,
            rooms: Array.isArray(d.rooms) && d.rooms.length && d.rooms.every((r: unknown) =>
              Array.isArray(r) && /^[\w-]+$/.test(r[0]) && typeof r[1] === 'string') ? d.rooms : old.rooms,
          }))
          if (Date.now() - Date.parse(updated) < 7 * 3600000) break
        } catch { if (controller.signal.aborted) return }
      }
    }
    void refresh()
    return () => controller.abort()
  }, [])
  const reduced = usePrefersReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden">
      {/*
        Photo (public/hero-banner.jpg) ab poore page ka FIXED background hai —
        App.tsx me fixed layer lagi hai, isliye scroll karne par photo move
        nahi hoti. Yahan sirf hero text ke peeche halka dark gradient hai
        taaki text saaf padha jaye; right side photo clear dikhegi.
      */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg/55 via-bg/15 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1100px] px-5 pb-16 pt-16 sm:px-6 lg:pb-20 lg:pt-24">
        <nav aria-label="Choose a job profile" className="flex flex-wrap gap-2">
          {Object.entries(roles).map(([key,item]) => <a key={key} href={key==='overview'?'/':'/'+key+'/'} aria-current={key===role?'page':undefined} className={'rounded-full border px-4 py-2 text-sm '+(role===key?'border-accent bg-accent text-bg':'border-border bg-surface hover:border-accent')}>{key==='overview'?'Overview':item[0]}</a>)}
        <button className="rounded-full border border-border bg-surface px-4 py-2 text-sm" onClick={()=>toggle(!light)}>{light?'Dark':'Light'} mode</button></nav>
        <p className="mt-8 text-sm font-semibold text-accent">Available immediately · Full-time or internship</p>

        {reduced ? (
          <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] sm:text-7xl">
            {profile.name}
          </h1>
        ) : (
          <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] text-ink sm:text-7xl">
            <DecryptedText
              text={profile.name}
              animateOn="inViewHover"
              revealDirection="start"
              sequential
              speed={45}
              maxIterations={14}
              scrambleColor="#3DDC97"
              encryptedClassName="text-accent/70"
            />
          </h1>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="font-display text-2xl font-semibold text-accent">{profile.headline}</span></div>
        <p className="mt-3 text-sm">Open to relocation · Pune, Mumbai &amp; Aurangabad</p>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={'/Samad-Shaikh-'+role+'.pdf'} download data-resume={role}
            className="rounded-xl bg-accent px-6 py-3 font-semibold text-bg transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Download résumé (PDF)
          </a>
          <a
            href="#enquiry"
            className="rounded-xl border border-border bg-surface px-6 py-3 font-semibold text-ink transition hover:-translate-y-0.5 hover:border-accent/60"
          >
            Discuss a role
          </a>
        </div>

        <div className="mt-5 flex flex-wrap gap-5 text-sm text-accent"><a href="#lab">Try the lab ↓</a><a href="#ask">Ask about Samad ↓</a><a href="https://calendly.com/samad_shaikh/30min">Book 30 minutes ↗</a><a href="#evidence">View case studies ↓</a><a href={profile.links.linkedin}>LinkedIn ↗</a><a href="/intro.mp4">Watch 15-second introduction ↗</a></div>
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
          {[{value: stats.completedRoomsNumber, label: 'TryHackMe rooms completed'}, ...profile.heroStats].map((stat) => (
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
        <div className="mt-4 rounded-2xl border border-border bg-surface p-5 text-sm text-ink">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a href={profile.links.tryhackme} className="font-semibold text-accent hover:underline">
              TryHackMe · TheWhiteHunter ↗
            </a>
            <span className="font-mono text-xs text-muted">Stats as of {stats.updated.slice(0,10)} UTC</span>
          </div>
          <div className="my-4 flex flex-wrap gap-x-6 gap-y-2">
            <span>Rank · {stats.rank}</span>
            <span>Badges · {stats.badgesNumber}</span>
            <span>Current streak · {stats.streak} {stats.streak === 1 ? 'day' : 'days'}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="text-muted">Featured rooms</span>
            {stats.rooms.map(([code,title]) => (
              <a key={code} className="text-accent hover:underline" href={'https://tryhackme.com/room/' + code}>{title} ↗</a>
            ))}
          </div>
          <a href={profile.links.tryhackme} className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-xl border border-border bg-bg px-4 py-2 font-mono text-xs hover:border-accent">
            <span className="font-bold text-accent">THM</span>
            <span>TheWhiteHunter</span>
            <span className="text-muted">· {stats.completedRoomsNumber} rooms · {stats.rank} ↗</span>
          </a>
        </div>

        <p className="mt-4 font-mono text-xs text-muted">
          {profile.headline} · {profile.location}
        </p>
      </div>
    </section>
  )
}
