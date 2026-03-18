import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const navLinks = [
  { to: '/', key: 'nav.home' },
  { to: '/om-oss', key: 'nav.about' },
  { to: '/tjanster', key: 'nav.services' },
  { to: '/projekt', key: 'nav.projects' },
  { to: '/kontakt', key: 'nav.contact' },
]

export default function Navbar() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const isHome = pathname === '/'
  const solid = scrolled || !isHome || menuOpen

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-ak-charcoal shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/images/logo.jpg" alt="AKEO Bygg" className="h-10 rounded" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors ${
                pathname === link.to
                  ? 'text-ak-accent'
                  : 'text-white hover:text-ak-accent-light'
              }`}
            >
              {t(link.key)}
            </Link>
          ))}
          <Link
            to="/kontakt"
            className="rounded-lg bg-ak-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ak-accent-dark"
          >
            {t('nav.cta')}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Meny"
        >
          <span className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-ak-charcoal px-6 pb-6 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`block py-3 text-sm font-medium ${
                pathname === link.to ? 'text-ak-accent' : 'text-white'
              }`}
            >
              {t(link.key)}
            </Link>
          ))}
          <Link
            to="/kontakt"
            className="mt-2 block rounded-lg bg-ak-accent px-5 py-2.5 text-center text-sm font-semibold text-white"
          >
            {t('nav.cta')}
          </Link>
        </div>
      )}
    </header>
  )
}
