import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import usePageTitle from '../hooks/usePageTitle'
import WorkItem from '../components/WorkItem'
import UnderlineBar from '../components/UnderlineBar'
import thumbShelly    from '../assets/images/event-roller-skate.png'
import thumbJess     from '../assets/images/Jess.png'
import montageVideo  from '../assets/Videos/Montage.mp4'
import shellyVideo   from '../assets/Videos/Shellys_Skate_Jam.mov'
import jessVideo     from '../assets/Videos/Jess_Final_compressed.mp4'

const WORK_ITEMS = [
  { title: 'Showreel', category: 'Video', video: montageVideo, featured: false },
  { title: "Shelly's Skate Jam", category: 'Event', thumbnail: thumbShelly, playVideo: shellyVideo },
  { title: 'Poetry Book Signing',  category: 'Event', thumbnail: thumbJess,      playVideo: jessVideo },
]

const CATEGORIES = ['All', 'Video', 'Event']

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0  },
}

export default function Work() {
  usePageTitle('Archive')
  const [activeFilter, setActiveFilter] = useState('All')
  const reduced = useReducedMotion()

  const filtered =
    activeFilter === 'All'
      ? WORK_ITEMS
      : WORK_ITEMS.filter((w) => w.category === activeFilter)

  return (
    <>
      {/* ── Header ───────────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.h1
            className="section-title text-text-light"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            animate="show"
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="whitespace-nowrap">Archive<span className="period-orange period-pulse" aria-hidden="true" /></span>
          </motion.h1>
          <UnderlineBar />
          <motion.p
            className="font-body text-lg text-muted mt-4"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            animate="show"
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Video. Events. Buffalo.
          </motion.p>
        </div>
      </section>

      {/* ── Filter tabs ──────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark pb-8 border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <div className="flex gap-6 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`font-body text-xs uppercase tracking-widest pb-2 border-b-2 transition-all duration-150 ${
                  activeFilter === cat
                    ? 'border-orange text-orange'
                    : 'border-transparent text-muted hover:text-text-light'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Grid — desktop filmstrip, mobile single col ─────── */}
      <section data-nav-theme="dark" className="section-dark py-16 md:py-20">
        {/* Mobile: single col, full width */}
        <div className="md:hidden flex flex-col gap-4 px-4">
          {filtered.map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              initial={reduced ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
            >
              <WorkItem title={item.title} category={item.category} thumbnail={item.thumbnail} video={item.video} playVideo={item.playVideo} comingSoon={item.comingSoon} objectPosition={item.objectPosition} featured={item.featured !== false} />
            </motion.div>
          ))}
        </div>

        {/* Desktop: horizontal filmstrip */}
        <div className="filmstrip-container hidden md:block pl-10">
          <div className="filmstrip pr-10">
            {filtered.map((item) => (
              <WorkItem
                key={item.title}
                title={item.title}
                category={item.category}
                thumbnail={item.thumbnail}
                video={item.video}
                playVideo={item.playVideo}
                comingSoon={item.comingSoon}
                objectPosition={item.objectPosition}
                featured={item.featured !== false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom note ──────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark pb-24">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <p className="font-body text-xs text-muted uppercase tracking-widest">
            <Link to="/founding" className="hover:text-orange transition-colors duration-150">
              Now booking the Founding Five.
            </Link>{' '}
            <Link to="/founding" className="hover:text-orange transition-colors duration-150">
              Yours could be next.
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
