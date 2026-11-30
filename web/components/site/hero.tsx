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
            src="/hero/Lumavok-digital-africa.webp"
            srcSet="/hero/Lumavok-digital-africa-480.webp 480w, /hero/Lumavok-digital-africa-800.webp 800w, /hero/Lumavok-digital-africa-1200.webp 1200w, /hero/Lumavok-digital-africa.webp 1664w"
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

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent md:h-40" />

      {/* Animated Greeting */}
      <div className="absolute bottom-28 inset-x-4 z-10 text-center drop-shadow-md pointer-events-none md:bottom-[28%]" aria-live="off">
        <AnimatePresence mode="wait">
          <motion.h2
            key={greetingIndex}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.78, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.06, y: -4 }}
            transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block origin-center text-xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-wide"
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
