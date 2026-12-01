import { useRef, useState, useEffect } from 'react'
import usePageTitle from '../hooks/usePageTitle'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion, useMotionValueEvent, useMotionTemplate, useMotionValue, animate } from 'motion/react'
import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'
import WorkItem from '../components/WorkItem'
import DirectionalCTA from '../components/DirectionalCTA'
import UnderlineBar from '../components/UnderlineBar'
import FoundingFive, { FIRST_FRAME_BADGE } from '../components/FoundingFive'
import heroVideo    from '../assets/Videos/Hero.mp4'
import montageVideo from '../assets/Videos/Montage.mp4'
import { SERVICES } from '../data/services'
import thumbShelly    from '../assets/images/event-roller-skate.png'
import thumbWater     from '../assets/images/water.jpg'
import thumbFireworks from '../assets/images/Fireworks.png'
import thumbJess      from '../assets/images/Jess.png'

const WORK_PREVIEW = [
  { title: "Shelly's Skate Jam", category: 'Event', thumbnail: thumbShelly },
  { title: 'Poetry Book Signing', category: 'Event', thumbnail: thumbJess,      comingSoon: true },
  { title: 'Waterfront',        category: 'Video', thumbnail: thumbWater,  objectPosition: '100% center' },
  { title: 'Fireworks in the Field', category: 'Event', thumbnail: thumbFireworks, comingSoon: true },
]

const STEPS = [
  { n: '01', body: 'Your film lives where people look you up: your website, your Google profile, your link in bio.' },
  { n: '02', body: 'The vertical clips go where people scroll: Instagram, TikTok, Stories.' },
  { n: '03', body: "So when they finally walk in, it doesn't feel like the first time." },
]

const PARA_WORDS = [
  { w: 'Most',        g: null     },
  { w: ' small',      g: null     },
  { w: ' businesses', g: null     },
  { w: ' post',       g: null     },
  { w: ' the',        g: null     },
  { w: ' same',       g: null     },
  { w: ' promos',     g: null     },
  { w: ' as',         g: null     },
  { w: ' everyone',   g: null     },
  { w: ' else,',      g: null     },
  { w: ' and',        g: null     },
  { w: ' people',     g: null     },
  { w: ' scroll',     g: null     },
  { w: ' right',      g: null     },
  { w: ' past.',      g: null     },
  { w: ' Nobody',     g: null     },
  { w: ' sees',       g: null     },
  { w: ' the',        g: 'hands'  },
  { w: ' hands,',     g: 'hands'  },
  { w: ' the',        g: 'history'},
  { w: ' history,',   g: 'history'},
  { w: ' or',         g: null     },
  { w: ' the',        g: 'reason' },
  { w: ' reason',     g: 'reason' },
  { w: ' you',        g: 'reason' },
  { w: ' opened',     g: 'reason' },
  { w: ' the',        g: 'reason' },
  { w: ' doors.',     g: 'reason' },
  { w: ' A',          g: null     },
  { w: ' Freshr',     g: null     },
  { w: ' film',       g: null     },
  { w: ' does.',      g: null     },
  { w: ' It',         g: null     },
  { w: ' shows',      g: null     },
  { w: ' people',     g: null     },
  { w: ' who',        g: null     },
  { w: ' you',        g: null     },
  { w: ' are,',       g: null     },
  { w: ' and',        g: null     },
  { w: ' gives',      g: null     },
  { w: ' regulars',   g: null     },
  { w: ' a',          g: null     },
  { w: ' reason',     g: null     },
  { w: ' to',         g: null     },
  { w: ' keep',       g: null     },
  { w: ' coming',     g: null     },
  { w: ' back.',      g: null     },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0  },
}

export default function Home() {
  usePageTitle(null)
  const ctaRef    = useRef(null)
  const periodRef = useRef(null)
  const reelRef   = useRef(null)
  const reduced   = useReducedMotion()
  const [reelOpen, setReelOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setReelOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const problemRef = useRef(null)
  const { scrollYProgress: problemProgress } = useScroll({
    target: problemRef,
    offset: ['start 100%', 'start 55%'],
  })
  const problemBlurPx  = useTransform(problemProgress, [0, 1], [12, 0])
  const problemOpacity = useTransform(problemProgress, [0, 1], [0.3, 1])
  const blurFilter     = useMotionTemplate`blur(${problemBlurPx}px)`

  const paraRef = useRef(null)
  const [paraFraction, setParaFraction] = useState(reduced ? 1 : 0)
  const { scrollYProgress: paraProgress } = useScroll({
    target: paraRef,
    offset: ['start end', 'end 50%'],
  })
  useMotionValueEvent(paraProgress, 'change', (v) => {
    if (reduced) return
    setParaFraction(Math.min(Math.max(v, 0), 1))
  })
  useEffect(() => {
    if (reduced) { setParaFraction(1); return }
    setParaFraction(paraProgress.get())
  }, [reduced])

  const stepsRef = useRef(null)
  const [revealed, setRevealed] = useState([false, false, false])

  const lineMotionValue = useMotionValue(0)
  const lineProgress = useTransform(lineMotionValue, [0, 1], ['0%', '100%'])

  useEffect(() => {
    if (reduced) {
      setRevealed([true, true, true])
      lineMotionValue.set(1)
      return
    }

    const el = stepsRef.current
    if (!el) return

    let timers = []
    let locked = false

    const noScroll  = (e) => e.preventDefault()
    const noKeys    = (e) => {
      if ([' ', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key))
        e.preventDefault()
    }

    const lock = () => {
      if (locked) return
      locked = true
      document.documentElement.style.overflow = 'hidden'
      window.addEventListener('wheel',     noScroll, { passive: false })
      window.addEventListener('touchmove', noScroll, { passive: false })
      window.addEventListener('keydown',   noKeys)
    }

    const unlock = () => {
      if (!locked) return
      locked = false
      document.documentElement.style.overflow = ''
      window.removeEventListener('wheel',     noScroll)
      window.removeEventListener('touchmove', noScroll)
      window.removeEventListener('keydown',   noKeys)
    }

    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      obs.disconnect()
      lock()
      animate(lineMotionValue, 1, { duration: 2.5, ease: 'linear' })
      timers = [
        setTimeout(() => setRevealed([true, false, false]),       200),
        setTimeout(() => setRevealed(p => [p[0], true, false]),   950),
        setTimeout(() => setRevealed(p => [p[0], p[1], true]),   1700),
        setTimeout(unlock,                                        2800),
      ]
    }, { threshold: 0.3 })

    obs.observe(el)
    return () => {
      obs.disconnect()
      timers.forEach(clearTimeout)
      unlock()
    }
  }, [reduced])

  const { scrollYProgress: ctaProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'center center'],
  })
  const circleScale    = useTransform(ctaProgress, [0, 1], reduced ? [1, 1] : [140, 1])
  const contentOpacity = useTransform(ctaProgress, [0.4, 1], reduced ? [1, 1] : [0, 1])

  // Animate circle from section center toward the real period position
  const circleOffsetX = useTransform(ctaProgress, (p) => {
    if (!periodRef.current || !ctaRef.current) return 0
    const pr = periodRef.current.getBoundingClientRect()
    const sr = ctaRef.current.getBoundingClientRect()
    return (pr.left - sr.left + pr.width / 2 - sr.width / 2) * p
  })
  const circleOffsetY = useTransform(ctaProgress, (p) => {
    if (!periodRef.current || !ctaRef.current) return 0
    const pr = periodRef.current.getBoundingClientRect()
    const sr = ctaRef.current.getBoundingClientRect()
    return (pr.top - sr.top + pr.height / 2 - sr.height / 2) * p
  })

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section data-nav-theme="dark" className="relative min-h-[100dvh] flex items-end pb-6 md:pb-28 grain-overlay overflow-hidden" style={{ backgroundColor: '#000' }}>
        {/* Hero image slot — replace src with real photography */}
        <div className="absolute inset-0 bg-black" aria-hidden="true">
          <video
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
          {/* Nav contrast guard — ensures white links always read against video */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />
        </div>

        <div className="relative z-10 w-full pl-10 pr-6 md:pl-16 md:pr-10">
          <motion.h1
            className="font-display text-[clamp(2.25rem,6.5vw,5.75rem)] uppercase text-white"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            animate="show"
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Not an ad. A feature<span className="period-orange" aria-hidden="true" />
          </motion.h1>

          <motion.div
            className="mt-6 max-w-md"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            animate="show"
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-body text-lg md:text-xl text-white/70">
              Short films about Buffalo businesses and the people behind them, so new customers know you before they ever walk in.
            </p>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-col gap-3 md:flex-row md:gap-4 text-white"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            animate="show"
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <DirectionalCTA to="/archive" className="text-center md:text-left">
              See the Work
            </DirectionalCTA>
            {/* Through March 2027: "Be one of the Founding Five →". After that, change to "Get Featured". */}
            <DirectionalCTA to="/founding" variant="primary" className="text-center md:text-left">
              Be one of the Founding Five →
            </DirectionalCTA>
          </motion.div>
        </div>
      </section>

      {/* ── The Problem ──────────────────────────────────────── */}
      <section data-nav-theme="light" className="section-light py-20 md:py-28">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.p
            className="font-body text-xs uppercase tracking-widest text-muted mb-6"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            The Problem
          </motion.p>
          <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] uppercase text-text-dark leading-tight max-w-3xl mb-8">
            <motion.span
              className="block"
              variants={fadeUp}
              initial={reduced ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              Your business has a story<span className="period-orange" aria-hidden="true" />
            </motion.span>
            <motion.span
              className="block"
              ref={problemRef}
              style={reduced ? {} : { filter: blurFilter, opacity: problemOpacity }}
            >
              Nobody's seen it<span className="period-orange" aria-hidden="true" />
            </motion.span>
          </h2>
          <p
            ref={paraRef}
            aria-label="Most small businesses post the same promos as everyone else, and people scroll right past. Nobody sees the hands, the history, or the reason you opened the doors. A Freshr film does. It shows people who you are, and gives regulars a reason to keep coming back."
            className="font-body text-lg text-text-dark max-w-[60ch] leading-relaxed mb-6"
          >
            {(() => {
              const N = PARA_WORDS.length
              const handsActive   = paraFraction >= 17/N && paraFraction < 22/N
              const historyActive = paraFraction >= 19/N && paraFraction < 24/N
              const reasonActive  = paraFraction >= 22/N && paraFraction < 32/N
              return PARA_WORDS.map(({ w, g }, i) => {
                const t = Math.min(Math.max((paraFraction - i / N) / (4 / N), 0), 1)
                const opacity = 0.25 + t * 0.45
                const accent = !reduced && (
                  (g === 'hands'   && handsActive)   ||
                  (g === 'history' && historyActive) ||
                  (g === 'reason'  && reasonActive)
                )
                return (
                  <span
                    key={i}
                    aria-hidden="true"
                    style={{
                      opacity,
                      ...(accent ? { color: 'rgb(var(--rgb-accent))' } : {}),
                      transition: 'color 0.4s ease',
                    }}
                  >{w}</span>
                )
              })
            })()}
          </p>
          <p
            className="font-body text-sm text-muted italic"
            style={{ opacity: Math.min(Math.max((paraFraction - 0.9) / 0.1, 0), 1) }}
          >
            Ads tell people to buy. A film shows them who you are.
          </p>
        </div>
      </section>

      {/* ── How it brings people in ──────────────────────────── */}
      <section data-nav-theme="light" className="section-light py-16 md:py-20 border-t border-text-dark/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10" ref={stepsRef}>
          <motion.p
            className="font-body text-xs uppercase tracking-widest text-muted mb-10"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            How It Brings People In
          </motion.p>

          {/* Desktop: horizontal timeline + 3-col grid */}
          <div className="hidden md:block">
            {/* Timeline track */}
            <div className="relative h-[2px] mb-10">
              <div className="absolute inset-0" style={{ backgroundColor: 'rgba(var(--rgb-accent), 0.15)' }} />
              <motion.div
                className="absolute left-0 top-0 h-full"
                style={{ width: lineProgress, backgroundColor: 'rgb(var(--rgb-accent))' }}
              >
                <div
                  className="absolute right-0 top-1/2 w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: 'rgb(var(--rgb-accent))', transform: 'translate(50%, -50%)' }}
                />
              </motion.div>
            </div>
            {/* Grid */}
            <div className="grid grid-cols-3 gap-16">
              {STEPS.map(({ n, body }, i) => (
                <div key={n} className="flex flex-col gap-3">
                  <div className="relative h-12 overflow-hidden">
                    <span
                      className="font-display text-5xl leading-none absolute inset-0"
                      style={{ color: 'rgb(var(--rgb-accent))', opacity: revealed[i] ? 0 : 0.18, transition: 'opacity 0.1s' }}
                      aria-hidden="true"
                    >{n}</span>
                    <AnimatePresence>
                      {revealed[i] && (
                        <motion.span
                          key="r"
                          className="font-display text-5xl leading-none absolute inset-0"
                          style={{ color: 'rgb(var(--rgb-accent))' }}
                          initial={{ y: '100%' }}
                          animate={{ y: '0%' }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        >{n}</motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <motion.p
                    className="font-body text-base text-text-dark/70 leading-relaxed"
                    initial={false}
                    animate={revealed[i] ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: revealed[i] ? 0.42 : 0 }}
                  >{body}</motion.p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: vertical timeline + stacked items */}
          <div className="md:hidden flex gap-6">
            {/* Vertical track */}
            <div className="relative w-[2px] self-stretch flex-shrink-0">
              <div className="absolute inset-0" style={{ backgroundColor: 'rgba(var(--rgb-accent), 0.15)' }} />
              <motion.div
                className="absolute left-0 top-0 w-full"
                style={{ height: lineProgress, backgroundColor: 'rgb(var(--rgb-accent))' }}
              >
                <div
                  className="absolute bottom-0 left-1/2 w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: 'rgb(var(--rgb-accent))', transform: 'translate(-50%, 50%)' }}
                />
              </motion.div>
            </div>
            {/* Stacked steps */}
            <div className="flex flex-col gap-10 flex-1">
              {STEPS.map(({ n, body }, i) => (
                <div key={n} className="flex flex-col gap-3">
                  <div className="relative h-12 overflow-hidden">
                    <span
                      className="font-display text-5xl leading-none absolute inset-0"
                      style={{ color: 'rgb(var(--rgb-accent))', opacity: revealed[i] ? 0 : 0.18, transition: 'opacity 0.1s' }}
                      aria-hidden="true"
                    >{n}</span>
                    <AnimatePresence>
                      {revealed[i] && (
                        <motion.span
                          key="r"
                          className="font-display text-5xl leading-none absolute inset-0"
                          style={{ color: 'rgb(var(--rgb-accent))' }}
                          initial={{ y: '100%' }}
                          animate={{ y: '0%' }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        >{n}</motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <motion.p
                    className="font-body text-base text-text-dark/70 leading-relaxed"
                    initial={false}
                    animate={revealed[i] ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: revealed[i] ? 0.42 : 0 }}
                  >{body}</motion.p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── Archive ──────────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark py-20 md:py-28 border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.div
            className="flex items-end justify-between mb-10"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <h2 className="section-title text-text-light">
                <span className="whitespace-nowrap">Archive<span className="period-orange period-pulse" aria-hidden="true" /></span>
              </h2>
              <UnderlineBar />
              <p className="font-body text-sm text-muted mt-3">Already filmed: Showreel · Shelly's Skate Jam · Poetry Book Signing</p>
            </div>
            <Link
              to="/archive"
              className="hidden md:inline font-body text-sm uppercase tracking-widest text-text-light/60 hover:text-orange transition-colors duration-150"
            >
              Full portfolio →
            </Link>
          </motion.div>

          {/* Featured video card */}
          <motion.div
            className="relative overflow-hidden rounded-xl cursor-pointer group aspect-video bg-black"
            onClick={() => setReelOpen(true)}
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <video
              src={montageVideo}
              preload="metadata"
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border-2 border-white/70 flex items-center justify-center group-hover:scale-110 group-hover:border-white transition-all duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" className="ml-1">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </div>
            </div>

            {/* Label */}
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
              <p className="font-body text-[10px] uppercase tracking-widest text-orange mb-1">Featured</p>
              <p className="font-body text-xs uppercase tracking-widest text-white/50 mb-1">2025</p>
              <p className="font-display text-3xl md:text-5xl uppercase text-white leading-none">
                Showreel<span className="period-orange" aria-hidden="true" />
              </p>
            </div>
          </motion.div>

          <Link
            to="/archive"
            className="mt-6 inline-block md:hidden font-body text-sm uppercase tracking-widest text-muted hover:text-orange transition-colors duration-150"
          >
            Full portfolio →
          </Link>
        </div>
      </section>

      {/* ── Lightbox ─────────────────────────────────────────── */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setReelOpen(false)}
          >
            <motion.video
              ref={reelRef}
              src={montageVideo}
              autoPlay
              playsInline
              controls
              className="max-w-[90vw] max-h-[85vh] w-full rounded-lg"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1,    opacity: 1 }}
              exit={{    scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
            <button
              className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors duration-150 text-2xl leading-none"
              onClick={() => setReelOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Services preview ─────────────────────────────────── */}
      <section data-nav-theme="light" className="section-light py-20 md:py-28">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.div
            className="flex items-end justify-between mb-6"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <h2 className="section-title text-text-dark">
                <span className="whitespace-nowrap">Services<span className="period-orange period-pulse" aria-hidden="true" /></span>
              </h2>
              <UnderlineBar />
            </div>
            <Link
              to="/services"
              className="hidden md:inline font-body text-sm uppercase tracking-widest text-text-dark/60 hover:text-orange transition-colors duration-150"
            >
              View all →
            </Link>
          </motion.div>
          <motion.div
            className="mb-8"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <FoundingFive />
          </motion.div>
          <div>
            {SERVICES.map((s, i) => (
              <ServiceCard
                key={s.title}
                index={i + 1}
                title={s.title}
                tagline={s.tagline}
                description={s.description}
                included={s.included}
                upgradeLine={s.upgradeLine}
                specs={s.specs}
                bestFor={s.bestFor}
                whatFor={s.whatFor}
                badge={s.title === 'First Frame' ? FIRST_FRAME_BADGE : undefined}
                badgeHref={s.title === 'First Frame' ? '/founding' : undefined}
                featured={s.title === 'First Frame'}
                cta={s.cta}
                ctaHref={s.ctaHref}
                image={s.image}
                video={s.video}
                onDark={false}
              />
            ))}
          </div>
          <Link
            to="/services"
            className="mt-8 inline-block md:hidden font-body text-sm uppercase tracking-widest text-muted hover:text-orange transition-colors duration-150"
          >
            View all services →
          </Link>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section ref={ctaRef} data-nav-theme="light" className="section-light relative overflow-hidden py-24 md:py-32">
        {/* Period bloom — starts full-screen, tracks to real period position on scroll */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            aria-hidden="true"
            className="rounded-full"
            style={{
              width:      '1rem',
              height:     '1rem',
              background: 'rgb(var(--rgb-accent))',
              x:          circleOffsetX,
              y:          circleOffsetY,
              scale:      circleScale,
            }}
          />
        </div>

        <motion.div
          className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 text-center"
          style={{ opacity: contentOpacity }}
        >
          <h2 className="font-display text-[clamp(48px,8vw,120px)] uppercase leading-none text-text-dark">
            Be the next<br />
            feature<span ref={periodRef} className="period-orange period-orange-cta period-pulse" aria-hidden="true" />
          </h2>
          <p className="font-body text-lg text-text-dark/60 mt-6 max-w-md mx-auto">
            Tell me why you opened the doors.
          </p>
          <DirectionalCTA to="/contact" className="mt-10">
            Let's Talk
          </DirectionalCTA>
        </motion.div>
      </section>
    </>
  )
}
