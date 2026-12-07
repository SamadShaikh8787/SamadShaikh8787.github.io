import LogoLoop from './react-bits/LogoLoop'
import { tools } from '../data/profile'

export default function ToolsStrip() {
  return (
    <section aria-label="Tools I use" className="border-y border-border/60 bg-surface/50">
      <div className="mx-auto w-full max-w-[1100px] px-5 py-8 sm:px-6">
        <LogoLoop
          logos={tools.map((tool) => ({
            node: (
              <span className="whitespace-nowrap px-2 font-mono text-sm font-medium text-muted">
                {tool}
              </span>
            ),
            title: tool,
          }))}
          speed={70}
          direction="left"
          width="100%"
          logoHeight={28}
          gap={40}
          pauseOnHover
          fadeOut
          fadeOutColor="#0B0F16"
          ariaLabel="Tools I use"
        />
      </div>
    </section>
  )
}
