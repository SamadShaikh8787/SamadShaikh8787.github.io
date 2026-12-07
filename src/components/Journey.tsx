import AnimatedContent from './react-bits/AnimatedContent'
import { certificates, journey } from '../data/profile'

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-24 border-t border-border/60">
      <div className="mx-auto w-full max-w-[1100px] px-5 py-16 sm:px-6 lg:py-20">
        <AnimatedContent trigger="scroll" distance={16} duration={0.5} threshold={0.4}>
          <p className="font-mono text-sm text-accent">[04]</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            Journey
          </h2>
        </AnimatedContent>

        <ol className="mt-10 space-y-0">
          {journey.map((item, index) => (
            <AnimatedContent
              key={item.title}
              trigger="scroll"
              distance={20}
              duration={0.5}
              threshold={0.25}
            >
              <li className="flex gap-5 border-t border-border py-6 sm:gap-8">
                <span className="font-display text-2xl font-bold text-accent/80 sm:text-3xl">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-widest text-accent-2">
                    {item.period}
                  </p>
                  <h3 className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xl font-semibold">
                    {item.title}
                    {item.badge && (
                      <span className="rounded-md border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide text-accent">
                        {item.badge}
                      </span>
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-muted sm:text-base">
                    {item.detail}
                  </p>
                </div>
              </li>
            </AnimatedContent>
          ))}
        </ol>

        <h3 className="mt-14 font-display text-2xl font-semibold">
          Certificates
        </h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <AnimatedContent
              key={cert.title}
              trigger="scroll"
              distance={18}
              duration={0.5}
              threshold={0.15}
            >
              <article className="h-full rounded-2xl border border-border bg-surface px-5 py-5">
                <h4 className="flex flex-wrap items-center gap-2 font-display text-base font-semibold leading-snug">
                  {cert.title}
                  {cert.badge && (
                    <span className="rounded-md border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-accent">
                      Simulation
                    </span>
                  )}
                </h4>
                {(cert.org || cert.date || cert.detail) && (
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {[cert.org, cert.date, cert.detail]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}
              </article>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  )
}
