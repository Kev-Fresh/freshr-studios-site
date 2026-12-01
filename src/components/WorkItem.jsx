import { useRef, useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

export default function WorkItem({ title, category, thumbnail, video, playVideo, comingSoon, objectPosition = 'center', featured = true }) {
  const reduced    = useReducedMotion()
  const videoRef   = useRef(null)
  const lightboxRef = useRef(null)
  const [playing,   setPlaying]   = useState(false)
  const [flashing,  setFlashing]  = useState(false)
  const [lightbox,  setLightbox]  = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  const CATEGORY_COLORS = {
    Video: 'text-orange',
    Photo: 'text-white',
    Event: 'text-muted',
  }

  const handleEnter = () => {
    if (video && videoRef.current) {
      videoRef.current.play()
      setPlaying(true)
    }
  }

  const handleLeave = () => {
    if (!video || !videoRef.current) return
    videoRef.current.pause()
    videoRef.current.currentTime = 0
    setPlaying(false)
  }

  const handleTap = () => {
    if (playVideo) {
      setLightbox(true)
    } else if (video) {
      if (playing) {
        videoRef.current.pause()
        setPlaying(false)
      } else {
        videoRef.current.play()
        setPlaying(true)
      }
    } else if (comingSoon) {
      if (flashing) return
      setFlashing(true)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setFlashing(false), 1400)
    }
  }

  return (
    <>
    <motion.div
      className="group relative flex-shrink-0 w-full md:w-80 overflow-hidden cursor-pointer"
      aria-label={`${title}, ${category}${comingSoon && !video && !playVideo ? ' — Coming Soon' : ''}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={handleTap}
      whileHover={reduced ? {} : { y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* Card image area */}
      <div className="relative aspect-[4/3] md:aspect-[4/5] bg-[#0E0E0E] overflow-hidden border border-white/10 group-hover:border-orange/40 transition-colors duration-300">

        {video ? (
          <video
            ref={videoRef}
            src={video}
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
        ) : thumbnail ? (
          <motion.img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover"
            style={{ objectPosition }}
            whileHover={reduced ? {} : { scale: 1.05 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-body text-xs uppercase tracking-widest text-white/20 text-center px-4">
              {title}
            </span>
          </div>
        )}

        {/* Play indicator — video cards only, visible when paused */}
        {video && (
          <AnimatePresence>
            {!playing && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
                  <svg width="14" height="16" viewBox="0 0 14 16" fill="white" className="ml-0.5" aria-hidden="true">
                    <path d="M0 0L14 8L0 16V0Z" />
                  </svg>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* Play button overlay — thumbnail + lightbox cards */}
        {playVideo && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <svg width="14" height="16" viewBox="0 0 14 16" fill="white" className="ml-0.5" aria-hidden="true">
                <path d="M0 0L14 8L0 16V0Z" />
              </svg>
            </div>
          </div>
        )}

        {/* Hover coming soon overlay — non-video placeholder cards only */}
        {comingSoon && !video && !playVideo && (
          <div className="absolute inset-0 bg-black/60 opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="font-body text-xs uppercase tracking-widest text-white/70">
              Coming Soon
            </span>
          </div>
        )}

        {/* Tap flash — coming soon cards only */}
        <AnimatePresence>
          {flashing && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-black/75 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <motion.p
                className="font-display text-2xl uppercase tracking-widest text-white"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, delay: 0.05, ease: 'easeOut' }}
              >
                Coming soon<span className="period-orange" aria-hidden="true" />
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category tag — always visible */}
        <div className="absolute bottom-3 left-3">
          <span
            className={`block font-body text-xs uppercase tracking-widest px-2 py-1 bg-black/80 backdrop-blur-sm
              ${CATEGORY_COLORS[category] ?? 'text-white'}`}
          >
            {category}
          </span>
        </div>
      </div>

      {/* Title */}
      <div className="mt-3">
        {featured && <p className="font-body text-[10px] uppercase tracking-widest text-orange mb-0.5">Featured</p>}
        <p className="font-body font-medium text-text-light truncate">
          {title}
        </p>
      </div>
    </motion.div>

    {/* Lightbox */}
    {playVideo && createPortal(
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightbox(false)}
          >
            <motion.video
              ref={lightboxRef}
              src={playVideo}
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
              onClick={() => setLightbox(false)}
              aria-label="Close"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
    )}
    </>
  )
}
