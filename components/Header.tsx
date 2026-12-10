'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { siteConfig } from '@/lib/config'

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isAtTop, setIsAtTop] = useState(true)

  useEffect(() => {
    const onScroll = () => setIsAtTop(window.scrollY <= 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileMenuOpen(false) }, [pathname])

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        document.getElementById('mobile-menu-toggle')?.focus()
      }
    }
    if (mobileMenuOpen) document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [mobileMenuOpen])

  const isHome = pathname === '/'

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,backdrop-filter,box-shadow,border-color] duration-300 ease-in-out ${
        isHome && isAtTop
          ? 'bg-transparent border-b border-transparent'
          : 'bg-background/80 backdrop-blur-sm border-b border-border'
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-[18px]">
        <Link
          href="/"
          aria-label={siteConfig.name}
          className="hover:opacity-70 transition-opacity"
        >
          <span
            style={{
              fontFamily: 'var(--font-playfair), Georgia, serif',
              fontWeight: 700,
              fontSize: '20px',
              lineHeight: 1,
              letterSpacing: '-0.01em',
              color: '#1a1535',
            }}
          >
            Jinyao Design
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {siteConfig.navigation.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={`transition-colors ${active || item.name === 'Work' ? 'text-foreground' : 'text-muted-foreground'} ${item.name === 'Work' ? 'underline underline-offset-4' : ''}`}
                style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                {item.name}
              </Link>
            )
          })}
          {siteConfig.externalLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors ${item.name === 'Resume' ? 'text-foreground underline underline-offset-4' : 'text-muted-foreground'}`}
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle"
          className="md:hidden p-3 -mr-3"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-border bg-background">
          <div className="px-6 py-4 space-y-4">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-sm tracking-wide ${
                  item.name === 'Work' || pathname === item.href || pathname.startsWith(item.href + '/')
                    ? 'text-foreground'
                    : 'text-muted-foreground'
                } ${item.name === 'Work' ? 'underline underline-offset-4' : ''}`}
              >
                {item.name.toUpperCase()}
              </Link>
            ))}
            {siteConfig.externalLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-sm tracking-wide ${item.name === 'Resume' ? 'text-foreground underline underline-offset-4' : 'text-muted-foreground'}`}
              >
                {item.name.toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
