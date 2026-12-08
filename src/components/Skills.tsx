import { motion } from 'motion/react'
import { Award, BookOpen, GraduationCap } from 'lucide-react'
import { certifications, education, publication, skills } from '../data/profile'
import { EASE } from '../lib/ease'
import { Reveal, SectionHeading, Serif } from './primitives'

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-line py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          index="04"
          label="Skills & recognition"
          title={
            <>
              A <Serif>backend</Serif> toolkit, sharpened by teaching it.
            </>
          }
        />
      </div>

      <div className="container-page">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <motion.div
              key={s.group}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.6, ease: EASE, delay: (i % 3) * 0.08 }}
              className="bg-bg p-7 transition-colors duration-300 hover:bg-surface"
            >
              <h3 className="eyebrow">{s.group}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li key={item} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <h3 className="eyebrow mb-5 flex items-center gap-2">
              <Award className="size-3.5" aria-hidden /> Certifications
            </h3>
            <ul className="divide-y divide-line border-y border-line">
              {certifications.map((c) => (
                <li key={c} className="py-3 text-sm">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h3 className="eyebrow mb-5 flex items-center gap-2">
              <GraduationCap className="size-3.5" aria-hidden /> Education
            </h3>
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.title} className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-medium">{e.title}</p>
                    <p className="text-sm text-muted">{e.place}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted">{e.period}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h3 className="eyebrow mb-5 flex items-center gap-2">
              <BookOpen className="size-3.5" aria-hidden /> Publication
            </h3>
            <p lang="id" className="font-serif text-xl leading-snug italic text-pretty">
              “{publication.title}”
            </p>
            <p className="mt-2 text-sm text-muted">{publication.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
