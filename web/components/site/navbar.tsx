'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname } from '@/i18n/routing'
import { useState, useEffect } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { ProductLauncher } from '@/components/site/product-launcher'
import { ModeToggle } from '@/components/site/mode-toggle'

import Image from 'next/image'

function Logo({ isScrolled }: { isScrolled: boolean }) {
  return (
    <Link href="/#accueil" className="flex items-center gap-3">
      <div className="relative h-14 w-24 sm:w-40 xl:w-48">
        {/* Logo for Dark Backgrounds */}
        <Image
          src="/lumavok-logo-light-transparent.png"
          alt="Lumavok Logo"
          fill
          sizes="(min-width: 1280px) 192px, (min-width: 640px) 160px, 96px"
          className={`object-contain object-left ${
            isScrolled ? 'hidden dark:block' : 'block'
          }`}
          priority
        />
        {/* Logo for Light Backgrounds */}
        <Image
          src="/lumavok-logo-dark-transparent.png"
          alt="Lumavok Logo"
          fill
          sizes="(min-width: 1280px) 192px, (min-width: 640px) 160px, 96px"
          className={`object-contain object-left ${
            isScrolled ? 'block dark:hidden' : 'hidden'
          }`}
          priority
        />
      </div>
    </Link>
  )
}

function LanguageSwitcher({ isScrolled }: { isScrolled: boolean }) {
  const locale = useLocale()
  const pathname = usePathname()
  const nextLocale = locale === 'fr' ? 'en' : 'fr'

  // Using a standard <a> tag to force a hard navigation.
  // This avoids a known React 19 / next-themes client-side navigation script error.
  return (
    <a
      href={`/${nextLocale}${pathname === '/' ? '' : pathname}`}
      className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-heading font-bold transition-colors ${
        isScrolled
          ? 'bg-secondary text-foreground hover:bg-foreground hover:text-background'
          : 'bg-white/10 text-white hover:bg-white hover:text-black'
      }`}
    >
      {locale === 'fr' ? 'EN' : 'FR'}
    </a>
  )
}

export function Navbar() {
  const t = useTranslations('Navbar')
  const [open, setOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  const links = [
    { label: t('about'), href: '/#a-propos' },
    { label: t('services'), href: '/#services' },
    { label: t('method'), href: '/#processus' },
    { label: t('pricing'), href: '/#tarifs' },
    { label: t('team'), href: '/#equipe' },
  ]

  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    
    setScrolled(latest > 40)

    if (latest > previous && latest > 140) {
      setHidden(true)
    } else if (latest < previous) {
      setHidden(false)
    }
  })

  useEffect(() => {
    let idleTimer: NodeJS.Timeout
    const unsubscribe = scrollY.on("change", () => {
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => {
        setHidden(false)
      }, 500)
    })

    return () => {
      unsubscribe()
      clearTimeout(idleTimer)
    }
  }, [scrollY])

  const isHidden = hidden && !open && !productsOpen
  const isScrolled = scrolled || open

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: isHidden ? "-100%" : "0%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`fixed inset-x-0 top-0 z-[200] ${
        isScrolled
          ? 'border-b border-border/60 bg-background/80 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <Logo isScrolled={isScrolled} />

        <ul className="hidden items-center gap-5 xl:gap-9 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`text-xs font-heading font-bold uppercase tracking-[0.14em] transition-colors ${
                  isScrolled
                    ? 'text-muted-foreground hover:text-foreground'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <ProductLauncher scrolled={isScrolled} onOpenChange={setProductsOpen} />
          <LanguageSwitcher isScrolled={isScrolled} />
          <ModeToggle scrolled={isScrolled} />
          <Link
            href="/#contact"
            className={`hidden rounded-full border px-6 py-2.5 text-xs font-heading font-bold uppercase tracking-[0.14em] transition-colors sm:inline-block ${
              isScrolled
                ? 'border-border text-foreground hover:bg-foreground hover:text-background'
                : 'border-white/30 text-white hover:bg-white hover:text-black'
            }`}
          >
            {t('contact')}
          </Link>
          <button
            type="button"
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className={`h-px w-6 transition-transform ${isScrolled ? 'bg-foreground' : 'bg-white'} ${open ? 'translate-y-[7px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-6 transition-opacity ${isScrolled ? 'bg-foreground' : 'bg-white'} ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`h-px w-6 transition-transform ${isScrolled ? 'bg-foreground' : 'bg-white'} ${open ? '-translate-y-[7px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col px-5 py-4">
            <li className="mb-4">
              <LanguageSwitcher isScrolled={true} />
            </li>
            {[...links, { label: t('contact'), href: '/#contact' }].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm font-heading font-bold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.header>
  )
}
