import { useEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useLocation } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import ServiceCard from '../components/ServiceCard'
import DirectionalCTA from '../components/DirectionalCTA'
import UnderlineBar from '../components/UnderlineBar'
import FoundingFive from '../components/FoundingFive'
import PageHero from '../components/PageHero'
import { SERVICES } from '../data/services'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0  },
}

export default function Services() {
  usePageTitle('The Services')
  const reduced  = useReducedMotion()
  const { hash } = useLocation()
  const targetId = hash.slice(1)

  useEffect(() => {
    if (!targetId) return
    const el = document.getElementById(targetId)
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 96
    setTimeout(() => window.scrollTo({ top: y, behavior: 'smooth' }), 120)
  }, [targetId])

  return (
    <>
      {/* ── Header ───────────────────────────────────────────── */}
      <PageHero src="/media/services-hero.png" className="pt-32 pb-8 md:pt-40 md:pb-10">
        {({ hasHero }) => (
          <>
            <motion.h1
              className="section-title"
              style={{ color: hasHero ? '#ffffff' : 'rgb(var(--rgb-text-light))' }}
              variants={fadeUp}
              initial={reduced ? false : 'hidden'}
              animate="show"
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="whitespace-nowrap">Services<span className="period-orange period-pulse" aria-hidden="true" /></span>
            </motion.h1>
            <UnderlineBar />
            <motion.p
              className="font-body text-lg mt-6 max-w-xl"
              style={{ color: hasHero ? 'rgba(255,255,255,0.75)' : 'rgb(var(--rgb-muted))' }}
              variants={fadeUp}
              initial={reduced ? false : 'hidden'}
              animate="show"
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Three ways to get seen.
            </motion.p>
            <motion.div
              className="mt-4"
              variants={fadeUp}
              initial={reduced ? false : 'hidden'}
              animate="show"
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <FoundingFive />
            </motion.div>
          </>
        )}
      </PageHero>

      {/* ── Service list ─────────────────────────────────────── */}
      <section data-nav-theme="light" className="section-light pb-20 md:pb-32 border-t border-text-dark/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 pt-2">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.id}
              variants={fadeUp}
              initial={reduced ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <ServiceCard
                id={s.id}
                initialOpen={s.id === targetId}
                label={s.label}
                headline={s.headline}
                payoff={s.payoff}
                spec={s.spec}
                ctaLabel={s.ctaLabel}
                ctaHref={s.ctaHref}
                detail={s.detail}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark py-20 md:py-24">
        <motion.div
          className="max-w-screen-xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          variants={fadeUp}
          initial={reduced ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="font-display text-4xl md:text-5xl uppercase text-text-light leading-tight">
              Not sure which service<br />is right for you<span className="text-orange">?</span>
            </p>
            <p className="font-body text-muted mt-4 max-w-sm">
              Tell me about your project. I'll help you figure it out.
            </p>
          </div>
          <DirectionalCTA to="/contact?service=not-sure" className="shrink-0">
            Let's Talk
          </DirectionalCTA>
        </motion.div>
      </section>
    </>
  )
}
