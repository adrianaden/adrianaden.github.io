import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import portrait from '../assets/adrian-portrait.webp'
import { useEffect, useRef, useState } from 'react'
import { principles, profile, stats } from '../data/profile'
import { EASE } from '../lib/ease'
import { Reveal, SectionHeading, Serif } from './primitives'

function CountUp({ to, prefix = '', suffix = '' }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, to])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {n}
      {suffix}
    </span>
  )
}

function Portrait() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <motion.figure
      ref={ref}
      initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0% round 24px)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ duration: 1.2, ease: EASE }}
      className="group relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-line bg-surface lg:col-span-5 lg:mx-0 lg:max-w-none"
    >
      <motion.img
        src={portrait}
        alt={`Portrait of ${profile.name}`}
        width={1086}
        height={1448}
        loading="lazy"
        decoding="async"
        style={reduce ? undefined : { y, scale: 1.14 }}
        className="absolute inset-0 size-full object-cover object-top"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
      <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/35 px-4 py-3 text-white backdrop-blur-md">
        <span>
          <span className="block text-sm font-medium">{profile.name}</span>
          <span className="block font-mono text-[0.7rem] text-white/70">{profile.role}</span>
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[0.7rem] text-white/80">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden />
          {profile.location.split(',')[0]}
        </span>
      </figcaption>
    </motion.figure>
  )
}

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              I build the parts of a product people only notice when they <Serif>break</Serif> — so they don't.
            </>
          }
        />

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Portrait />

          <Reveal className="lg:col-span-7 lg:pt-4">
            <p className="text-lg leading-relaxed text-pretty md:text-xl">{profile.summary}</p>
            <p className="mt-6 text-muted text-pretty">
              Outside of shipping, I mentor engineers as an ADPList Top 100 backend mentor and speak about
              refactoring and testing at communities like JVM Indonesia.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Domains">
              {profile.domains.map((d) => (
                <li key={d} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm">
                  {d}
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              {stats.map((s, i) => (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
                  className="bg-bg p-5 md:p-6"
                >
                  <p className="text-3xl font-medium tracking-tight md:text-4xl">
                    <CountUp to={s.value} prefix={'prefix' in s ? s.prefix : ''} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted text-pretty">{s.label}</p>
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {principles.map((p, i) => (
            <motion.li
              key={p.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
              className="group bg-surface p-6 transition-colors duration-300 hover:bg-surface-2 md:p-7"
            >
              <span className="font-mono text-xs text-accent-ink">0{i + 1}</span>
              <h3 className="mt-4 font-medium">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted text-pretty">{p.body}</p>
            </motion.li>
          ))}
        </ol>

      </div>
    </section>
  )
}
