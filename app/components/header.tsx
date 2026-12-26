'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site'

const mainNavItems = [
  { href: '/', label: 'Home' },
  { href: '/relist-home-las-vegas', label: 'January relist' },
  { href: '/process', label: 'The relist' },
  { href: '/condos', label: 'Condos' },
  { href: '/neighborhoods', label: 'Communities' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <>
      <div className="bg-stone-950 text-[11px] uppercase tracking-[0.28em] text-[#e6d3b3] py-2">
        <div className="container mx-auto px-6 text-center">
          January relists for December expirations. July is the second window.
        </div>
      </div>

      <header className="bg-[#f3efe6] border-b border-stone-300 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20 gap-4">
            <Link href="/" className="flex flex-col flex-shrink-0">
              <span className="font-display text-3xl font-normal leading-none text-stone-950">
                Dr. Jan Duffy
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-stone-500">
                Expired listings · Las Vegas
              </span>
            </Link>

            <nav className="hidden xl:flex items-center gap-1 flex-1 justify-center">
              {mainNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 text-[11px] uppercase tracking-[0.16em] ${
                    isActive(item.href) ? 'text-stone-950' : 'text-stone-500 hover:text-stone-950'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={`tel:${SITE_PHONE_TEL}`}
                className="hidden sm:flex items-center gap-2 border border-stone-950 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-stone-950"
              >
                <Phone className="w-4 h-4" />
                <span>{SITE_PHONE_DISPLAY}</span>
              </a>
              <a
                href={`tel:${SITE_PHONE_TEL}`}
                className="sm:hidden flex items-center justify-center w-12 h-12 border border-stone-950 text-stone-950"
                aria-label={`Call ${SITE_PHONE_DISPLAY}`}
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 text-stone-700"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen ? (
          <div className="xl:hidden border-t border-stone-300 bg-[#f3efe6]">
            <div className="container mx-auto px-4 py-4 space-y-1">
              {mainNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-3 font-medium text-stone-800"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </header>
    </>
  )
}
