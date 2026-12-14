import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { artist, getWhatsAppUrl } from '../config/artist.js'
import { navigation } from '../data/artistData.js'
import { services } from '../data/servicesData.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="wordmark"><span className="wordmark-mark">SS</span><span>{artist.name}</span></Link>
            <Link to="/" className="footer-logo-link" aria-label={`${artist.name} official logo`}>
              <img className="footer-logo" src="/images/sam-sax-logo-secondary.jpg" alt="" loading="lazy" />
            </Link>
            <p>{artist.tagline}</p>
            <a className="footer-book" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">Make an enquiry <ArrowUpRight size={15} /></a>
          </div>
          <div className="footer-col"><span className="eyebrow">Explore</span>{navigation.map((item) => <Link key={item.label} to={item.href}>{item.label}</Link>)}</div>
          <div className="footer-col"><span className="eyebrow">Performances</span>{services.map((service) => <Link key={service.id} to={`/booking?eventType=${encodeURIComponent(service.category)}`}>{service.title}</Link>)}</div>
          <div className="footer-col"><span className="eyebrow">Connect</span><a href={`mailto:${artist.email}`}>{artist.email}</a><a href={`tel:${artist.phone.replace(/[^\d+]/g, '')}`}>{artist.phone}</a><Link to="/booking">Booking enquiries <ArrowUpRight size={13} /></Link>{artist.social.tiktok && <a href={artist.social.tiktok} target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={13} /></a>}</div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {artist.name}. All rights reserved.</span>
          <span>{artist.tagline}</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
