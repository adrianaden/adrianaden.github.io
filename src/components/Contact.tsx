import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/profile'
import { EASE } from '../lib/ease'
import { GitHubIcon, LinkedInIcon, Reveal, Serif } from './primitives'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    { label: 'LinkedIn', href: profile.socials.linkedin, icon: LinkedInIcon },
    { label: 'GitHub', href: profile.socials.github, icon: GitHubIcon },
    { label: 'Resume (PDF)', href: profile.resumeUrl, icon: FileText },
  ]

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-24 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/2 left-1/2 -z-10 size-[60rem] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
      />
      <div className="container-page">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="text-accent-ink">05</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            Contact
          </p>
        </Reveal>

        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ staggerChildren: 0.07 }}
          className="max-w-5xl text-[clamp(2.4rem,7vw,6rem)] leading-[1.02] font-medium tracking-[-0.035em]"
        >
          {['Let’s', 'build', 'something', 'reliable.'].map((w, i, arr) => (
            <span key={w} className="mr-[0.24em] inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className={`inline-block ${i === arr.length - 1 ? 'text-accent-ink' : ''}`}
                variants={{ hidden: { y: '110%' }, show: { y: 0 } }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                {i === arr.length - 1 ? <Serif>{w}</Serif> : w}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <Reveal delay={0.2}>
          <p className="mt-8 max-w-xl text-lg text-muted text-pretty">
            Hiring for a lead or senior backend role, need a hand with a scaling problem, or looking for a mentor?
            My inbox is open.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-accent px-7 text-lg font-medium text-on-accent transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Mail className="size-5" aria-hidden />
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-line-strong px-6 font-medium transition-colors duration-200 hover:bg-surface-2"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="ok"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="inline-flex items-center gap-2 text-accent-ink"
                >
                  <Check className="size-4" aria-hidden /> Copied
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="inline-flex items-center gap-2"
                >
                  <Copy className="size-4" aria-hidden /> Copy email
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </Reveal>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {links.map(({ label, href, icon: Icon }, i) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.1 + i * 0.06 }}
            >
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full items-center justify-between gap-4 bg-bg p-6 transition-colors duration-300 hover:bg-surface"
              >
                <span className="flex items-center gap-3">
                  <Icon className="size-5 text-muted transition-colors duration-300 group-hover:text-fg" aria-hidden />
                  {label}
                </span>
                <ArrowUpRight
                  className="size-4 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="container-page flex flex-col items-start justify-between gap-3 text-sm text-muted sm:flex-row sm:items-center">
        <p>
          © {YEAR} {profile.name}
        </p>
        <p className="font-mono text-xs">
          Built with React, Tailwind & Motion · {profile.location}
        </p>
        <a href="#top" className="transition-colors duration-200 hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
