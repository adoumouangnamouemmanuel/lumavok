'use client'

import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'

const greetings = ['Welcome', 'Bienvenue', 'Akwaaba', 'Ne waõngo', 'Karibu', 'مرحباً', 'Barka da Zoua', 'Wamkelekile', 'እንኳን ደህና መጡ', 'Dalal ak Jàmm', 'Nnọọ', 'Karibu Sana', 'Mbi o ye']

export function Hero() {
  const t = useTranslations('Hero')
  const ref = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const [greetingIndex, setGreetingIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion) return
    const interval = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % greetings.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [reducedMotion])
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative flex h-[75svh] min-h-[28rem] w-full items-center justify-center overflow-hidden md:h-auto md:min-h-0"
    >
      <motion.div
        style={reducedMotion ? undefined : { scale: imageScale, y: imageY }}
        className="h-full w-full md:h-auto"
      >
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
          className="h-full w-full md:h-auto"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Use the supplied pre-optimized WebP variants as native responsive candidates. */}
          <img
            src="/hero/Lumavok-ordinateur.webp"
            srcSet="/hero/Lumavok-480.webp 480w, /hero/Lumavok-800.webp 800w, /hero/Lumavok-1200.webp 1200w, /hero/Lumavok-ordinateur.webp 1664w"
            alt={t('alt_img')}
            width={1664}
            height={936}
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center md:h-auto"
          />
        </motion.div>
      </motion.div>

      {/* Animated Greeting */}
      <div className="absolute bottom-16 inset-x-4 z-10 text-center drop-shadow-md pointer-events-none md:bottom-[20%]" aria-live="off">
        <AnimatePresence mode="wait">
          <motion.h2
            key={greetingIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="text-xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-wide"
          >
            {greetings[greetingIndex]}
          </motion.h2>
        </AnimatePresence>
      </div>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
          {t('scroll')}
        </span>
        <div className="relative h-12 w-[1px] overflow-hidden bg-white/20">
          <motion.div 
            className="absolute left-0 top-0 h-1/2 w-full bg-white"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
