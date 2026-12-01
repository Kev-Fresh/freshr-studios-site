import { motion, useReducedMotion } from 'motion/react'
import usePageTitle from '../hooks/usePageTitle'
import DirectionalCTA from '../components/DirectionalCTA'
import UnderlineBar from '../components/UnderlineBar'
import FivePillars from '../components/FivePillars'
import picOfMe from '../assets/images/pic_of_me.jpg'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0  },
}

export default function About() {
  usePageTitle('Story')
  const reduced = useReducedMotion()

  return (
    <>
      {/* ── Header ───────────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.h1
            className="section-title text-text-light"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            animate="show"
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="whitespace-nowrap">Story<span className="period-orange" aria-hidden="true" style={{ marginLeft: '-0.02em' }} /></span>
          </motion.h1>
          <UnderlineBar />
        </div>
      </section>

      {/* ── Mission section ───────────────────────────────────── */}
      <section data-nav-theme="light" className="section-light py-20 md:py-28">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.div
            className="flex flex-col gap-6 max-w-2xl"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-5xl md:text-6xl uppercase text-text-dark leading-none">
              Some stories<br />don't get<br />told<span className="period-orange period-pulse" aria-hidden="true" />
            </h2>
            <p className="font-body text-text-dark/70 leading-relaxed max-w-[65ch]">
              Buffalo is full of culture — neighborhoods, scenes, and communities with their own stories. It's what makes Buffalo what it is. With so
              many things going on but not enough eyes on them, Freshr aims to tell the stories
              of the people and places that are shaping Buffalo for the better.
            </p>
            <p className="font-body text-text-dark/70 leading-relaxed max-w-[65ch]">
              I show up, put what they do on camera, up close, and connect Buffalo with itself.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Pull quote ───────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark py-24 md:py-36 border-t border-white/10">
        <blockquote className="max-w-screen-xl mx-auto px-6 md:px-10">
          <div className="font-display text-[clamp(2rem,5.5vw,5rem)] uppercase text-text-light leading-[0.92] max-w-5xl">
            {[
              '“Buffalo has stories',
              'worth seeing that',
              'nobody has pointed',
            ].map((line, i) => (
              <motion.div
                key={i}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.div>
            ))}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              a camera at yet<span className="period-orange period-pulse" aria-hidden="true" />”
            </motion.div>
          </div>
          <motion.footer
            className="mt-10 font-body text-sm uppercase tracking-widest text-muted"
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
          >
            — Kevin Cole Jr., Founder & Director, Freshr Studios
          </motion.footer>
        </blockquote>
      </section>

      {/* ── Founder ──────────────────────────────────────────── */}
      <section data-nav-theme="light" className="section-light py-20 md:py-28 border-t border-text-dark/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.div
            className="flex flex-col md:flex-row items-start gap-10 md:gap-16"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={picOfMe}
              alt="Kevin Cole Jr., Founder & Director of Freshr Studios"
              className="w-40 h-40 md:w-56 md:h-56 object-cover object-top rounded-sm shrink-0"
            />
            <div className="flex flex-col gap-3 justify-center">
              <p className="font-body text-text-dark/80 leading-relaxed max-w-[52ch]">
                Kevin Cole Jr. is the founder and director of Freshr Studios. Born and raised in Buffalo, he started Freshr to put a camera on the people and places the city doesn't see enough of.
              </p>
              <p className="font-body text-text-dark/80 leading-relaxed max-w-[52ch]">
                When you work with Freshr, you work with me. I shoot it, I edit it, and I answer your messages.
              </p>
              <div>
                <p className="font-body font-semibold text-text-dark">Kevin Cole Jr.</p>
                <p className="font-body text-xs text-muted uppercase tracking-widest mt-0.5">Founder & Director, Freshr Studios</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Five Pillars ─────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark py-20 md:py-28 border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <motion.h2
            className="section-title text-text-light"
            variants={fadeUp}
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            The Five <span className="whitespace-nowrap">Pillars<span className="period-orange" aria-hidden="true" /></span>
          </motion.h2>
          <UnderlineBar className="mb-14" />
          <FivePillars variant="stack" />
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section data-nav-theme="dark" className="section-dark py-20 md:py-24 border-t border-white/10">
        <motion.div
          className="max-w-screen-xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          variants={fadeUp}
          initial={reduced ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-display text-4xl md:text-5xl uppercase text-text-light leading-tight">
            Ready to work<span className="text-orange">?</span>
          </p>
          <DirectionalCTA to="/contact" className="shrink-0">
            Let's Talk
          </DirectionalCTA>
        </motion.div>
      </section>
    </>
  )
}
