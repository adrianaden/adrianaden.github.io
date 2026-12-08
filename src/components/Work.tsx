import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { work, type CaseStudy } from '../data/profile'
import { EASE } from '../lib/ease'
import { SectionHeading, Serif, Tag } from './primitives'

const GAP = 16
const pad = (n: number) => String(n).padStart(2, '0')
/** Phrase-style highlights (vs. short numbers) get a smaller, wrapping type size. */
const isLong = (item: CaseStudy) => item.metric.value.length > 12

/** Hook-only card: metric + title. Clicking expands it into the full case study. */
function CaseCard({
  item,
  index,
  onOpen,
  buttonRef,
}: {
  item: CaseStudy
  index: number
  onOpen: () => void
  buttonRef: (el: HTMLButtonElement | null) => void
}) {
  return (
    <motion.button
      ref={buttonRef}
      type="button"
      layoutId={`case-${item.id}`}
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${item.title} — open case study`}
      style={{ borderRadius: 24 }}
      className="group relative flex h-[22rem] w-[80vw] max-w-[22rem] shrink-0 snap-start flex-col overflow-hidden border border-line bg-surface p-7 text-left transition-colors duration-300 hover:border-line-strong sm:w-[22rem]"
    >
      <span className="flex w-full items-center justify-between font-mono text-xs text-muted">
        <span>
          {item.company} · {item.year}
        </span>
        <span>{pad(index + 1)}</span>
      </span>

      <motion.span layoutId={`case-metric-${item.id}`} className="mt-10 block">
        <span
          className={`block font-medium tracking-tight text-accent-ink ${
            isLong(item) ? 'text-3xl leading-[1.1] text-balance' : 'whitespace-nowrap text-4xl sm:text-5xl'
          }`}
        >
          {item.metric.value}
        </span>
        <span className="mt-2 block font-mono text-xs text-muted">{item.metric.label}</span>
      </motion.span>

      <span className="mt-auto flex w-full items-end justify-between gap-4">
        <motion.span layoutId={`case-title-${item.id}`} className="block text-xl font-medium tracking-tight text-balance">
          {item.title}
        </motion.span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong transition-[background-color,color,transform] duration-300 group-hover:rotate-90 group-hover:bg-accent group-hover:text-on-accent">
          <Plus className="size-4" aria-hidden />
        </span>
      </span>
    </motion.button>
  )
}

function CaseDialog({ item, index, onClose }: { item: CaseStudy; index: number; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const fade = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE, delay: 0.15 } },
    exit: { opacity: 0, transition: { duration: 0.1 } },
  }

  return (
    <>
      <motion.div
        aria-hidden
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[85] bg-bg/75 backdrop-blur-sm"
      />
      <div className="pointer-events-none fixed inset-0 z-[86] grid place-items-center p-4">
        <motion.div
          layoutId={`case-${item.id}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`case-title-${item.id}`}
          style={{ borderRadius: 24 }}
          className="pointer-events-auto relative max-h-[88svh] w-full max-w-2xl overflow-y-auto border border-line-strong bg-surface p-7 shadow-2xl md:p-10"
        >
          <div className="flex items-center justify-between font-mono text-xs text-muted">
            <span>
              {item.company} · {item.year}
            </span>
            <div className="flex items-center gap-4">
              <span>
                {pad(index + 1)} / {pad(work.length)}
              </span>
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Close case study"
                className="grid size-10 place-items-center rounded-full border border-line-strong text-fg transition-colors duration-200 hover:bg-surface-2"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          <motion.div layoutId={`case-metric-${item.id}`} className="mt-8">
            <p
              className={`font-medium tracking-tight text-accent-ink ${
                isLong(item) ? 'text-4xl leading-[1.1] text-balance md:text-5xl' : 'text-6xl md:text-7xl'
              }`}
            >
              {item.metric.value}
            </p>
            <p className="mt-2 font-mono text-xs text-muted">{item.metric.label}</p>
          </motion.div>

          <motion.h3
            layoutId={`case-title-${item.id}`}
            id={`case-title-${item.id}`}
            className="mt-8 text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            {item.title}
          </motion.h3>

          <motion.div {...fade}>
            <p className="mt-4 text-lg text-muted text-pretty">{item.summary}</p>

            <h4 className="eyebrow mt-8">What I did</h4>
            <ul className="mt-4 space-y-3">
              {item.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  {h}
                </li>
              ))}
            </ul>

            <h4 className="eyebrow mt-8">Stack</h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  )
}

export function Work() {
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = useState<number | null>(null)
  const [current, setCurrent] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })

  const { scrollXProgress } = useScroll({ container: trackRef })
  const progress = useSpring(scrollXProgress, { stiffness: 200, damping: 30 })

  const step = () => (cardRefs.current[0]?.offsetWidth ?? 352) + GAP

  const onScroll = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCurrent(Math.min(work.length - 1, Math.round(el.scrollLeft / step())))
    setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    onScroll()
    window.addEventListener('resize', onScroll)
    return () => window.removeEventListener('resize', onScroll)
  }, [onScroll])

  const scrollByCards = (dir: 1 | -1) => trackRef.current?.scrollBy({ left: dir * step(), behavior: 'smooth' })

  const close = useCallback(() => {
    setActive((i) => {
      if (i !== null) requestAnimationFrame(() => cardRefs.current[i]?.focus())
      return null
    })
  }, [])

  return (
    <section id="work" className="relative overflow-hidden border-t border-line py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          index="03"
          label="Selected work"
          title={
            <>
              Systems I've <Serif>designed, migrated</Serif> and led.
            </>
          }
          description="A few of the projects that shaped how I think about scale, reliability and teams. Details are kept at a level that respects my former employers' confidentiality."
        />

        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted">Tap a card for the full story</p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted tabular-nums" aria-live="polite">
              {pad(current + 1)} / {pad(work.length)}
            </span>
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={edges.start}
              aria-label="Previous case studies"
              className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors duration-200 hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={edges.end}
              aria-label="Next case studies"
              className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors duration-200 hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Track bleeds to the viewport edge but starts aligned with the page container. */}
      <motion.div
        ref={trackRef}
        layoutScroll
        onScroll={onScroll}
        role="list"
        aria-label="Case studies"
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto pb-2"
        style={{
          gap: GAP,
          paddingInline: 'var(--track-pad)',
          scrollPaddingInline: 'var(--track-pad)',
          ['--track-pad' as string]: 'max(1.25rem, calc((100vw - 72rem) / 2 + 2rem))',
        }}
      >
        {work.map((item, i) => (
          <motion.div
            key={item.id}
            role="listitem"
            className="shrink-0 snap-start"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.8, ease: EASE, delay: Math.min(i, 3) * 0.08 }}
          >
            <CaseCard
              item={item}
              index={i}
              onOpen={() => setActive(i)}
              buttonRef={(el) => {
                cardRefs.current[i] = el
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      <div className="container-page mt-8">
        <div className="h-px w-full overflow-hidden bg-line" aria-hidden>
          <motion.div className="h-full origin-left bg-accent" style={{ scaleX: progress }} />
        </div>
      </div>

      <AnimatePresence>
        {active !== null && <CaseDialog key={work[active].id} item={work[active]} index={active} onClose={close} />}
      </AnimatePresence>
    </section>
  )
}
