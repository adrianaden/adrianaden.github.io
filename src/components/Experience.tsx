import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { experience } from '../data/profile'
import { EASE } from '../lib/ease'
import { Reveal, SectionHeading, Serif, Tag } from './primitives'

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <section id="experience" className="relative border-t border-line py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          index="02"
          label="Experience"
          title={
            <>
              Twelve years, five companies, one <Serif>throughline</Serif>: making critical systems reliable.
            </>
          }
          description="From SaaS and payment gateways to a super-app and a trading platform — progressively owning bigger systems and, later, the teams that build them."
        />

        <ol ref={listRef} className="relative">
          {/* Timeline rail + scroll-linked progress */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line md:left-[calc(33.333%-0.5px)]" />
          <motion.span
            aria-hidden
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-accent md:left-[calc(33.333%-0.5px)]"
          />

          {experience.map((job, i) => (
            <li key={job.company} className="relative grid gap-6 pb-16 pl-8 last:pb-0 md:grid-cols-3 md:gap-12 md:pl-0">
              {/* Node */}
              <motion.span
                aria-hidden
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '0px 0px -30% 0px' }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="absolute top-1.5 left-0 size-[11px] rounded-full border-2 border-bg bg-accent ring-1 ring-accent md:left-[calc(33.333%-5.5px)]"
              />

              <Reveal className="md:sticky md:top-28 md:self-start md:pr-12 md:text-right">
                <p className="font-mono text-xs text-muted">{job.period}</p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">{job.company}</h3>
                {job.companyNote && <p className="mt-1 text-sm text-muted">{job.companyNote}</p>}
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </Reveal>

              <div className="space-y-8 md:col-span-2">
                {job.roles.map((role, r) => (
                  <motion.article
                    key={role.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                    transition={{ duration: 0.7, ease: EASE, delay: r * 0.05 }}
                    className="group rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong md:p-7"
                  >
                    <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="text-lg font-medium">
                        {role.title}
                        {i === 0 && r === 0 && (
                          <span className="ml-2 align-middle rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[0.65rem] text-accent-ink">
                            latest
                          </span>
                        )}
                      </h4>
                      <span className="font-mono text-xs text-muted">{role.period}</span>
                      {role.subtitle && <p className="w-full text-sm text-muted">{role.subtitle}</p>}
                    </header>
                    <ul className="mt-4 space-y-2.5">
                      {role.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[0.95rem] text-muted text-pretty">
                          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong transition-colors duration-300 group-hover:bg-accent" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                ))}
                <Reveal y={8} className="flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
