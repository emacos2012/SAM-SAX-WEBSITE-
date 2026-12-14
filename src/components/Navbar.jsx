import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { artist, getWhatsAppUrl } from '../config/artist.js'
import { navigation } from '../data/artistData.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('')
      return undefined
    }

    const sections = Array.from(document.querySelectorAll('main section[id]'))
    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0]
      if (current) setActiveSection(current.target.id)
    }, { rootMargin: '-25% 0px -65% 0px' })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <header className={`site-header${scrolled || menuOpen ? ' site-header--solid' : ''}`}>
      <div className="nav-wrap">
        <Link className="wordmark" to="/" aria-label={`${artist.name} home`}>
          <img className="wordmark-logo" src="/images/sam-sax-logo-primary.jpg" alt={`${artist.name} logo`} />
          <span className="wordmark-copy">
            <strong>{artist.name}</strong>
            <small>{artist.tagline}</small>
          </span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => {
            const active = item.href === '/'
              ? location.pathname === '/' && activeSection === 'home'
              : location.pathname === '/' && activeSection === item.href.slice(2)
            return (
              <Link
                key={item.label}
                className={active ? 'nav-link nav-link--active' : 'nav-link'}
                to={item.href}
              >
                {item.label}
              </Link>
            )
          })}
          <a className="button button--gold nav-book" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
            Book now <span aria-hidden="true">↗</span>
          </a>
          <a className="mobile-nav-contact" href={`tel:${artist.phone.replace(/[^\d+]/g, '')}`}>
            Call {artist.phone}
          </a>
        </nav>
      </div>
    </header>
  )
}
