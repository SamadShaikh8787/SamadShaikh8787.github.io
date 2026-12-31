import { useEffect, useRef, useState } from 'react'
import AnimatedContent from './react-bits/AnimatedContent'
import ClickSpark from './react-bits/ClickSpark'
import { profile, terminalCommands, terminalResponses } from '../data/profile'

interface TerminalLine {
  id: number
  text: string
  tone: 'command' | 'output'
}

const directLinks = [
  { label: profile.email, href: `mailto:${profile.email}`, external: false },
  { label: 'GitHub', href: profile.links.github, external: true },
  { label: 'LinkedIn', href: profile.links.linkedin, external: true },
  { label: 'TryHackMe', href: profile.links.tryhackme, external: true },
]

export default function Contact() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 0, text: "Type 'help' for commands.", tone: 'output' },
  ])
  const [input, setInput] = useState('')
  const [copied, setCopied] = useState(false)
  const nextId = useRef(1)
  const outputRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const el = outputRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  function runCommand(raw: string) {
    const command = raw.trim().toLowerCase()
    if (!command) return

    if (command === 'clear') {
      setLines([])
      return
    }

    const response =
      terminalResponses[command] ??
      [`Unknown command: ${command}`, "Type 'help' for available commands."]

    const newLines: TerminalLine[] = [
      { id: nextId.current++, text: `$ ${command}`, tone: 'command' },
      ...response.map((text) => ({
        id: nextId.current++,
        text,
        tone: 'output' as const,
      })),
    ]
    setLines((previous) => [...previous, ...newLines])
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    runCommand(input)
    setInput('')
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-border/60">
      <div className="mx-auto w-full max-w-[1100px] px-5 py-16 sm:px-6 lg:py-20">
        <AnimatedContent trigger="scroll" distance={16} duration={0.5} threshold={0.4}>
          <p className="font-mono text-sm text-accent">[05]</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            Contact
          </h2>
        </AnimatedContent>
        <p className="mt-3 max-w-xl text-muted">
          Open to entry-level IT support and security roles — type a command below, tap one, or use
          the direct links.
        </p>

        <ClickSpark
          sparkColor="#3DDC97"
          sparkSize={7}
          sparkRadius={16}
          sparkCount={7}
          duration={400}
        >
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex items-center gap-2 border-b border-border px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
              <span className="ml-3 font-mono text-xs text-muted">secure_comms</span>
            </div>

            <div
              ref={outputRef}
              className="h-64 overflow-y-auto px-5 py-5 font-mono text-sm leading-6"
              aria-live="polite"
            >
              {lines.length === 0 ? (
                <p className="text-muted">Terminal cleared. Type &apos;help&apos;.</p>
              ) : (
                lines.map((line) => (
                  <p
                    key={line.id}
                    className={
                      line.tone === 'command'
                        ? 'mt-3 break-words text-accent first:mt-0'
                        : 'break-words text-ink/85'
                    }
                  >
                    {line.text}
                  </p>
                ))
              )}
              <p aria-hidden="true" className="text-accent">
                <span className="terminal-cursor">▍</span>
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-border px-5 py-3.5"
            >
              <span className="font-mono text-accent" aria-hidden="true">
                $
              </span>
              <label htmlFor="terminal-input" className="sr-only">
                Terminal command
              </label>
              <input
                id="terminal-input"
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="type a command…"
                autoComplete="off"
                spellCheck={false}
                className="w-full min-w-0 bg-transparent font-mono text-sm text-ink placeholder:text-muted/70 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg border border-border bg-bg px-3 py-1.5 font-mono text-xs text-accent transition hover:border-accent/60"
              >
                Run
              </button>
            </form>
          </div>
        </ClickSpark>

        <div className="mt-4 flex flex-wrap gap-2">
          {terminalCommands.map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => {
                runCommand(command)
                inputRef.current?.focus()
              }}
              className="rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted transition hover:border-accent/60 hover:text-accent"
            >
              {command}
            </button>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Direct channels
          </h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {directLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="rounded-xl border border-border bg-surface px-5 py-3 text-sm font-medium text-ink transition hover:border-accent/60 hover:text-accent"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={copyEmail}
              aria-live="polite"
              className="rounded-xl border border-border bg-bg px-5 py-3 font-mono text-sm text-muted transition hover:border-accent/60 hover:text-accent"
            >
              {copied ? 'Copied!' : 'Copy email'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
