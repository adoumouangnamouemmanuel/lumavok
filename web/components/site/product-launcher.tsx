'use client'

import { Popover } from '@base-ui/react/popover'
import { X } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { useTranslations } from 'next-intl'

const products = [
  {
    name: 'Lumavok Real Estate',
    description: 'realEstate',
    href: 'https://apparts.lumavok.com/',
    domain: 'apparts.lumavok.com',
    logo: '/images/products/lumavok.webp',
    logoClassName: 'bg-white p-2.5',
  },
  {
    name: 'Ashesi Marketplace: Hilltop',
    description: 'hilltop',
    href: 'https://hilltop.lumavok.com/',
    domain: 'hilltop.lumavok.com',
    logo: '/images/products/hilltop.webp',
    logoClassName: 'bg-[#7c1924]',
  },
] as const

export function ProductLauncher({ scrolled, onOpenChange }: { scrolled: boolean; onOpenChange: (open: boolean) => void }) {
  const t = useTranslations('Products')
  const [open, setOpen] = useState(false)

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    onOpenChange(nextOpen)
  }

  return (
    <Popover.Root open={open} onOpenChange={handleOpenChange}>
      <Popover.Trigger
        aria-label={t('title')}
        title={t('title')}
        className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${scrolled ? 'text-foreground hover:bg-secondary data-[popup-open]:bg-secondary' : 'text-white hover:bg-white/15 data-[popup-open]:bg-white/15'}`}
      >
        <span aria-hidden="true" className="grid grid-cols-3 gap-[3px]">
          {Array.from({ length: 9 }, (_, index) => <span key={index} className="h-1 w-1 rounded-full bg-current" />)}
        </span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={14} align="end" collisionPadding={12} className="z-[300]">
          <Popover.Popup className="max-h-[calc(100svh-7rem)] w-[min(25rem,calc(100vw-1.5rem))] origin-[var(--transform-origin)] overflow-y-auto rounded-3xl border border-border bg-popover text-popover-foreground shadow-[0_20px_70px_-20px_rgba(0,0,0,0.35)] outline-none transition-[opacity,transform] duration-200 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 motion-reduce:transition-none">
            <div className="flex items-start justify-between gap-4 px-6 pb-4 pt-6">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Lumavok</p>
                <Popover.Title className="font-heading text-2xl font-bold tracking-tight">{t('title')}</Popover.Title>
                <Popover.Description className="mt-1 text-sm leading-relaxed text-muted-foreground">{t('description')}</Popover.Description>
              </div>
              <Popover.Close aria-label={t('close')} className="-mr-2 -mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">
                <X className="h-4 w-4" aria-hidden="true" />
              </Popover.Close>
            </div>
            <ul className="space-y-2 px-3 pb-3">
              {products.map(({ name, description, href, domain, logo, logoClassName }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => handleOpenChange(false)} className="group flex items-center gap-4 rounded-2xl border border-transparent p-3 transition-colors hover:border-border hover:bg-secondary/65 focus-visible:border-ring focus-visible:bg-secondary/65 focus-visible:outline-2 focus-visible:outline-ring">
                    <span className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl ring-1 ring-black/5 ${logoClassName}`}>
                      <Image src={logo} alt="" width={64} height={64} className="h-full w-full object-contain" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.9375rem] font-semibold leading-snug">{name}</span>
                      <span className="mt-1 block text-sm leading-snug text-muted-foreground">{t(description)}</span>
                      <span className="mt-2 block truncate text-xs text-muted-foreground transition-colors group-hover:text-foreground">{domain}</span>
                    </span>
                    <span className="sr-only">{t('newTab')}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="border-t border-border bg-secondary/35 px-6 py-3 text-xs leading-relaxed text-muted-foreground">{t('footer')}</div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
