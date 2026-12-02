import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'

export default function ServiceCard({
  id, label, headline, payoff, spec, ctaLabel, ctaHref, detail,
  onDark = false, initialOpen = false,
}) {
  const [open, setOpen] = useState(initialOpen)
  const reduced = useReducedMotion()

  const borderColor   = onDark ? 'border-text-light/10' : 'border-text-dark/15'
  const headingColor  = onDark ? 'text-text-light' : 'text-text-dark'
  const bodyColor     = onDark ? 'text-muted' : 'text-text-dark/60'
  const btnBase       = onDark
    ? 'border border-text-light/30 text-text-light hover:border-text-light'
    : 'bg-[#0E0E0E] text-white hover:opacity-80'
  const toggleBase    = onDark
    ? 'border border-text-light/30 text-orange hover:border-text-light'
    : 'bg-[#0E0E0E] text-white hover:opacity-80'

  return (
    <div id={id} style={{ scrollMarginTop: '6rem' }} className={`border-b ${borderColor}`}>

      {/* ── Main row ─────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-10 py-6 md:py-8">

        {/* Left: label + headline + payoff + spec */}
        <div className="flex-1 min-w-0">
          <p className="font-body text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'rgb(var(--rgb-accent))' }}>{label}</p>
          <h3 className={`font-display text-[clamp(2rem,4vw,3.5rem)] uppercase leading-none ${headingColor} mb-2`}>
            {headline}<span className="period-orange" aria-hidden="true" />
          </h3>
          <p className={`font-body text-sm ${bodyColor}`}>{payoff}</p>
          {spec && <p className="font-body text-xs italic text-muted mt-1">{spec}</p>}
        </div>

        {/* Right: CTA + toggle — always rendered, stacks under line on mobile, row on md+ */}
        <div className="flex items-center gap-2 shrink-0 md:pt-7">
          <Link
            to={ctaHref}
            className={`flex items-center px-5 font-body text-xs uppercase tracking-widest min-h-[44px] transition-opacity duration-150 ${btnBase}`}
          >
            {ctaLabel}
          </Link>
          <button
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-label={open ? `Close ${label} details` : `Expand ${label} details`}
            className={`flex items-center justify-center min-h-[44px] min-w-[44px] font-body text-xl transition-opacity duration-150 ${toggleBase}`}
          >
            {open ? '×' : '+'}
          </button>
        </div>
      </div>

      {/* ── Inline detail ────────────────────────────────── */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className={`font-body text-sm pb-6 ${bodyColor}`}>{detail}</p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
