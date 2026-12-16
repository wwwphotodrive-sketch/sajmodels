'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About Us' },
  { href: '/contact-us', label: 'Contact Us' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const overHero = pathname === '/'

  return (
    <header
      className={cn(
        'z-40 w-full border-b-2 border-accent',
        overHero
          ? 'absolute inset-x-0 top-0 bg-hero-overlay text-accent'
          : 'relative bg-background text-brand shadow-[0_12px_24px_-8px_rgb(0_0_0/0.35)]',
      )}
    >
      <div className="mx-auto flex h-16 items-center justify-between px-6 md:h-24 md:px-12">
        <Link
          href="/"
          className="font-logo text-2xl font-semibold uppercase tracking-[0.08em] md:text-5xl"
        >
          SAJ Models
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'text-sm uppercase tracking-[0.1em] transition-opacity hover:opacity-70',
                      active && 'font-bold',
                      overHero && !active && 'text-primary-foreground/90',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="bg-background text-brand md:hidden">
          <ul className="flex flex-col px-6 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className={cn(
                    'block py-3 text-sm uppercase tracking-[0.1em]',
                    pathname === link.href && 'font-bold',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
