import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import type { MouseEvent } from 'react'
import { profile } from '../data/profile'
import { EASE } from '../lib/ease'
import { GitHubIcon, LinkedInIcon } from './primitives'

const headline: { text: string; serif?: boolean }[] = [
  { text: 'Backend' },
  { text: 'systems' },
  { text: 'that' },
  { text: 'stay' },
  { text: 'calm', serif: true },
  { text: 'under' },
  { text: 'load.' },
]

export function Hero() {
  const mx = useMotionValue(50)
  const my = useMotionValue(30)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, var(--glow), transparent 70%)`

  function onMove(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 100)
    my.set(((e.clientY - r.top) / r.height) * 100)
  }

  return (
    <section
      id="top"
      onMouseMove={onMove}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <motion.div className="absolute inset-0 -z-10" style={{ background: spotlight }} aria-hidden />

      <div className="container-page">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
            className="mb-8 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-xs">
              <span className="relative flex size-2">
                <span className="absolute inset-0 rounded-full bg-accent animate-ping-soft" />
                <span className="relative size-2 rounded-full bg-accent" />
              </span>
              {profile.status}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <MapPin className="size-3.5" aria-hidden />
              {profile.location} · {profile.timezone}
            </span>
          </motion.div>

          <p className="eyebrow mb-5">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {profile.name} — {profile.role}
            </motion.span>
          </p>

          <h1 className="text-[clamp(2.6rem,7vw,5.4rem)] leading-[1.02] font-medium tracking-[-0.035em]">
            <span className="sr-only">Backend systems that stay calm under load.</span>
            <span aria-hidden className="flex flex-wrap gap-x-[0.24em]">
              {headline.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className={`inline-block ${w.serif ? 'font-serif font-normal italic tracking-normal text-accent-ink' : ''}`}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.35 + i * 0.06 }}
                  >
                    {w.text}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.85 }}
            className="mt-7 max-w-xl text-lg text-muted text-pretty"
          >
            I'm {profile.firstName} — a lead engineer with <span className="text-fg">12+ years</span> designing
            scalable, fault-tolerant platforms for <span className="text-fg">fintech, e-payments and trading</span>{' '}
            at Big Tech Companies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-on-accent transition-transform duration-200 hover:-translate-y-0.5"
            >
              View selected work
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
            </a>
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 font-medium transition-colors duration-200 hover:bg-surface-2"
            >
              Get in touch
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-12 place-items-center rounded-full text-muted transition-colors duration-200 hover:text-fg"
              >
                <LinkedInIcon className="size-5" />
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="grid size-12 place-items-center rounded-full text-muted transition-colors duration-200 hover:text-fg"
              >
                <GitHubIcon className="size-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted md:flex"
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-widest">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line-strong">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-fg"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  )
}
