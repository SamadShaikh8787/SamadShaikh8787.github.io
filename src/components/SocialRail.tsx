import Magnet from './react-bits/Magnet'
import { profile } from '../data/profile'

const socials = [
  { short: 'GH', label: 'GitHub', href: profile.links.github },
  { short: 'in', label: 'LinkedIn', href: profile.links.linkedin },
  { short: 'THM', label: 'TryHackMe', href: profile.links.tryhackme },
]

/** Vertical social rail — desktop only (lg screens), left side. */
export default function SocialRail() {
  return (
    <nav
      aria-label="Social links"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
    >
      {socials.map((social) => (
        <Magnet key={social.label} padding={40} magnetStrength={2.5}>
          <a
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.label}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface font-mono text-xs font-semibold text-muted transition hover:border-accent/60 hover:text-accent"
          >
            {social.short}
          </a>
        </Magnet>
      ))}
      <span className="mt-2 h-24 w-px bg-border" aria-hidden="true" />
    </nav>
  )
}
