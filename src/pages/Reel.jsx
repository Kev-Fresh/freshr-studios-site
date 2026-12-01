import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion, useMotionValueEvent } from 'motion/react'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import usePageTitle from '../hooks/usePageTitle'
import DirectionalCTA from '../components/DirectionalCTA'
import montageVideo   from '../assets/Videos/Montage.mp4'
import shellyVideo    from '../assets/Videos/Shellys_Skate_Jam.mov'
import thumbMuralfest from '../assets/images/Muralfest.jpg'
import thumbFireworks from '../assets/images/Fireworks.png'
import thumbShelly    from '../assets/images/event-roller-skate.png'

const WHO_CARDS = [
  { title: 'Festivals and organizers', body: "This year's recap is next year's ticket sales." },
  { title: 'Venues',       body: 'Halls, rinks, galleries, breweries. A packed night on film helps book the next one.' },
  { title: 'Nonprofits',   body: 'Your gala or community day, ready for grant reports and donor emails.' },
  { title: 'Grand openings', body: 'Opening day only happens once. Keep it working after the doors close.' },
]

const REEL_STEPS = [
  { n: '01', title: 'Sells next year',                  body: 'Drop it the day tickets go on sale. People buy what they can see.' },
  { n: '02', title: 'Shows sponsors what they paid for', body: "Proof for this year's partners, and a pitch for next year's." },
  { n: '03', title: 'Keeps working for months',          body: "Your website, your socials, your grant reports, the email to next year's vendors." },
]

const HOW_STEPS = [
  { n: '1.', title: 'Tell me about it.',   body: 'A quick call about the event, the crowd and who the film is for. The earlier, the better.' },
  { n: '2.', title: 'You run your event.', body: "I cover it start to finish. You don't manage a camera or a shot list." },
  { n: '3.', title: 'You get your Reel.',  body: 'A 90-second film of the whole night, ready to post, send and pitch with.' },
]

const PROOF_ITEMS = [
  { title: 'MuralFest',               thumbnail: thumbMuralfest, playVideo: null },
  { title: 'Juneteenth',              thumbnail: null,           playVideo: null, missing: true },
  { title: 'Fireworks in the Field',  thumbnail: thumbFireworks, playVideo: null },
  { title: "Shelly's Skate Jam",      thumbnail: thumbShelly,    playVideo: shellyVideo },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0  },
}

function ProofCard({ title, thumbnail, playVideo, missing }) {
  const [lightbox, setLightbox] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  return (
    <>
      <motion.div
        className="flex flex-col gap-3 cursor-pointer group"
        onClick={playVideo ? () => setLightbox(true) : undefined}
        whileHover={reduced ? {} : { y: -4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        aria-label={title}
      >
        <div className="relative aspect-[4/5] bg-[#0E0E0E] overflow-hidden border border-white/10 group-hover:border-orange/40 transition-colors duration-300">
          {thumbnail && !missing ? (
            <motion.img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover"
              whileHover={reduced ? {} : { scale: 1.05 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="font-body text-xs uppercase tracking-widest text-white/20 text-center px-4">{title}</span>
            </div>
          )}
          {playVideo && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg width="14" height="16" viewBox="0 0 14 16" fill="white" className="ml-0.5" aria-hidden="true">
                  <path d="M0 0L14 8L0 16V0Z" />
                </svg>
              </div>
            </div>
          )}
        </div>
        <div>
          <p className="font-body text-[10px] uppercase tracking-widest text-orange mb-0.5">Featured</p>
          <p className="font-body font-medium text-text-light truncate">{title}</p>
        </div>
      </motion.div>

      {playVideo && createPortal(
        <AnimatePresence>
          {lightbox && (
            <motion.div
              className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLightbox(false)}
            >
              <motion.video
                src={playVideo} autoPlay playsInline controls
                className="max-w-[90vw] max-h-[85vh] w-full rounded-lg"
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
              <button
                className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors duration-150 text-2xl leading-none"
                onClick={() => setLightbox(false)} aria-label="Close"
              >✕</button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}

export default function Reel() {
  usePageTitle('The Reel')
  const reduced = useReducedMotion()

  useEffect(() => {
    const existing = document.querySelector('meta[name="description"]')
    const meta = existing || document.createElement('meta')
    if (!existing) { meta.name = 'description'; document.head.appendChild(meta) }
    const prev = meta.getAttribute('content') || ''
    meta.setAttribute('content', '90-second event films for Buffalo festivals, venues, nonprofits and grand openings.')
    return () => meta.setAttribute('content', prev)
  }, [])

  // "What one film does" scroll-driven timeline
  const stepsRef = useRef(null)
  const [revealed, setRevealed] = useState([false, false, false])

  const { scrollYProgress: stepsProgress } = useScroll({
    target: stepsRef,
    offset: ['start 85%', 'end 50%'],
  })
  const lineProgress = useTransform(stepsProgress, [0, 1], ['0%', '100%'])

  useMotionValueEvent(stepsProgress, 'change', (v) => {
    if (reduced) return
    setRevealed(prev => [
      prev[0] || v >= 0.08,
      prev[1] || v >= 0.38,
      prev[2] || v >= 0.68,
    ])
  })

  useEffect(() => {
    if (reduced) { setRevealed([true, true, true]); return }
    setRevealed([stepsProgress.get() >= 0.08, stepsProgress.get() >= 0.38, stepsProgress.get() >= 0.68])
  }, [reduced])

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">

            {/* Left: copy */}
            <div>
              <motion.p
                className="font-body text-xs uppercase tracking-widest text-muted mb-5"
                variants={fadeUp} initial={reduced ? false : 'hidden'} animate="show"
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                The Reel
              </motion.p>
              <motion.h1
                className="font-display text-[clamp(2.5rem,5.5vw,5rem)] uppercase text-text-light leading-[0.9] mb-6"
                variants={fadeUp} initial={reduced ? false : 'hidden'} animate="show"
                transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                Your event happened once<span className="period-orange" aria-hidden="true" />{' '}
                The Reel keeps it working all year<span className="period-orange period-pulse" aria-hidden="true" />
              </motion.h1>
              <motion.p
                className="font-body text-lg text-muted max-w-md mb-8 leading-relaxed"
                variants={fadeUp} initial={reduced ? false : 'hidden'} animate="show"
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                A 90-second film of your whole event, made to sell next year's tickets, keep your sponsors coming back, and show funders what their money did.
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-3"
                variants={fadeUp} initial={reduced ? false : 'hidden'} animate="show"
                transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  onClick={() => document.getElementById('proof')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-block px-8 py-3 font-body font-semibold uppercase tracking-widest text-sm border border-text-light/40 rounded-sm text-text-light hover:border-orange hover:text-orange transition-colors duration-150"
                >
                  See past Reels
                </button>
                <DirectionalCTA to="/contact?service=the-reel">
                  Tell me about your event →
                </DirectionalCTA>
              </motion.div>
            </div>

            {/* Right: media box */}
            <motion.div
              variants={fadeUp} initial={reduced ? false : 'hidden'} animate="show"
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[4/5] bg-[#111] border border-white/10 overflow-hidden">
                <video
                  src={montageVideo}
                  autoPlay muted loop playsInline
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              </div>
              <p className="font-body text-xs text-muted/50 mt-3 leading-relaxed">
                Footage loop goes here: crowd, stage and fireworks cuts from MuralFest and Fireworks in the Field.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Who it's for ─────────────────────────────────────── */}
      <section data-nav-theme="light" className="section-light py-16 md:py-20">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.p
            className="font-body text-xs uppercase tracking-widest text-muted mb-6"
            variants={fadeUp} initial={reduced ? false : 'hidden'}
            whileInView="show" viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Who it's for
          </motion.p>
          <motion.h2
            className="font-display text-[clamp(2rem,5vw,4rem)] uppercase text-text-dark leading-tight mb-10"
            variants={fadeUp} initial={reduced ? false : 'hidden'}
            whileInView="show" viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Built for the people who run the night<span className="period-orange period-pulse" aria-hidden="true" />
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {WHO_CARDS.map(({ title, body }, i) => (
              <motion.div
                key={title}
                className="border border-text-dark/15 p-5"
                variants={fadeUp} initial={reduced ? false : 'hidden'}
                whileInView="show" viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-body font-semibold text-sm text-text-dark mb-2">{title}</p>
                <p className="font-body text-sm text-text-dark/60 leading-relaxed">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What one film does ───────────────────────────────── */}
      <section data-nav-theme="light" className="section-light py-16 md:py-20 border-t border-text-dark/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10" ref={stepsRef}>
          <motion.p
            className="font-body text-xs uppercase tracking-widest text-muted mb-10"
            variants={fadeUp} initial={reduced ? false : 'hidden'}
            whileInView="show" viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            What one film does
          </motion.p>

          {/* Desktop */}
          <div className="hidden md:block">
            <div className="relative h-[2px] mb-10">
              <div className="absolute inset-0" style={{ backgroundColor: 'rgba(var(--rgb-accent), 0.15)' }} />
              <motion.div
                className="absolute left-0 top-0 h-full"
                style={{ width: lineProgress, backgroundColor: 'rgb(var(--rgb-accent))' }}
              >
                <div className="absolute right-0 top-1/2 w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: 'rgb(var(--rgb-accent))', transform: 'translate(50%, -50%)' }}
                />
              </motion.div>
            </div>
            <div className="grid grid-cols-3 gap-16">
              {REEL_STEPS.map(({ n, title, body }, i) => (
                <div key={n} className="flex flex-col gap-2">
                  <div className="relative h-12 overflow-hidden">
                    <span
                      className="font-display text-5xl leading-none absolute inset-0"
                      style={{ color: 'rgb(var(--rgb-accent))', opacity: revealed[i] ? 0 : 0.18, transition: 'opacity 0.1s' }}
                      aria-hidden="true"
                    >{n}</span>
                    <AnimatePresence>
                      {revealed[i] && (
                        <motion.span key="r" className="font-display text-5xl leading-none absolute inset-0"
                          style={{ color: 'rgb(var(--rgb-accent))' }}
                          initial={{ y: '100%' }} animate={{ y: '0%' }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        >{n}</motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <motion.p className="font-body font-semibold text-sm text-text-dark"
                    initial={false}
                    animate={revealed[i] ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: revealed[i] ? 0.42 : 0 }}
                  >{title}</motion.p>
                  <motion.p className="font-body text-sm text-text-dark/60 leading-relaxed"
                    initial={false}
                    animate={revealed[i] ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: revealed[i] ? 0.52 : 0 }}
                  >{body}</motion.p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex gap-6">
            <div className="relative w-[2px] self-stretch flex-shrink-0">
              <div className="absolute inset-0" style={{ backgroundColor: 'rgba(var(--rgb-accent), 0.15)' }} />
              <motion.div className="absolute left-0 top-0 w-full"
                style={{ height: lineProgress, backgroundColor: 'rgb(var(--rgb-accent))' }}
              >
                <div className="absolute bottom-0 left-1/2 w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: 'rgb(var(--rgb-accent))', transform: 'translate(-50%, 50%)' }}
                />
              </motion.div>
            </div>
            <div className="flex flex-col gap-10 flex-1">
              {REEL_STEPS.map(({ n, title, body }, i) => (
                <div key={n} className="flex flex-col gap-2">
                  <div className="relative h-12 overflow-hidden">
                    <span
                      className="font-display text-5xl leading-none absolute inset-0"
                      style={{ color: 'rgb(var(--rgb-accent))', opacity: revealed[i] ? 0 : 0.18, transition: 'opacity 0.1s' }}
                      aria-hidden="true"
                    >{n}</span>
                    <AnimatePresence>
                      {revealed[i] && (
                        <motion.span key="r" className="font-display text-5xl leading-none absolute inset-0"
                          style={{ color: 'rgb(var(--rgb-accent))' }}
                          initial={{ y: '100%' }} animate={{ y: '0%' }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        >{n}</motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <motion.p className="font-body font-semibold text-sm text-text-dark"
                    initial={false}
                    animate={revealed[i] ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: revealed[i] ? 0.42 : 0 }}
                  >{title}</motion.p>
                  <motion.p className="font-body text-sm text-text-dark/60 leading-relaxed"
                    initial={false}
                    animate={revealed[i] ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: revealed[i] ? 0.52 : 0 }}
                  >{body}</motion.p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Proof ────────────────────────────────────────────── */}
      <section id="proof" data-nav-theme="dark" className="section-dark py-16 md:py-20">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.div
            className="flex items-end justify-between mb-10"
            variants={fadeUp} initial={reduced ? false : 'hidden'}
            whileInView="show" viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="section-title text-text-light">
              Already on the reel<span className="period-orange period-pulse" aria-hidden="true" />
            </h2>
            <Link
              to="/archive"
              className="font-body text-xs uppercase tracking-widest text-text-light/50 hover:text-orange transition-colors duration-150 hidden md:inline shrink-0 ml-6"
            >
              Full archive →
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {PROOF_ITEMS.map(({ title, thumbnail, playVideo, missing }, i) => (
              <motion.div
                key={title}
                variants={fadeUp} initial={reduced ? false : 'hidden'}
                whileInView="show" viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProofCard title={title} thumbnail={thumbnail} playVideo={playVideo} missing={missing} />
              </motion.div>
            ))}
          </div>
          <Link
            to="/archive"
            className="md:hidden mt-8 inline-block font-body text-xs uppercase tracking-widest text-muted hover:text-orange transition-colors duration-150"
          >
            Full archive →
          </Link>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark py-16 md:py-20 border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.p
            className="font-body text-xs uppercase tracking-widest text-muted mb-10"
            variants={fadeUp} initial={reduced ? false : 'hidden'}
            whileInView="show" viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            How it works
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
            {HOW_STEPS.map(({ n, title, body }, i) => (
              <motion.div
                key={n}
                className="flex flex-col gap-2"
                variants={fadeUp} initial={reduced ? false : 'hidden'}
                whileInView="show" viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-body font-semibold text-text-light">{n} {title}</p>
                <p className="font-body text-sm text-muted leading-relaxed">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────────────── */}
      <section data-nav-theme="light" className="section-light py-20 md:py-28">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.h2
            className="font-display text-[clamp(48px,8vw,120px)] uppercase leading-none text-text-dark mb-6"
            variants={fadeUp} initial={reduced ? false : 'hidden'}
            whileInView="show" viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Let's film<br />
            the night<span className="period-orange period-pulse period-orange-cta" aria-hidden="true" />
          </motion.h2>
          <motion.p
            className="font-body text-lg text-text-dark/60 mb-10"
            variants={fadeUp} initial={reduced ? false : 'hidden'}
            whileInView="show" viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Tell me why you started it.
          </motion.p>
          <motion.div
            variants={fadeUp} initial={reduced ? false : 'hidden'}
            whileInView="show" viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <DirectionalCTA to="/contact?service=the-reel">
              Let's Talk
            </DirectionalCTA>
          </motion.div>
        </div>
      </section>
    </>
  )
}
