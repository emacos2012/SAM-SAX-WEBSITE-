import { ArrowUpRight, Instagram, Mail, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { artist, getWhatsAppUrl } from '../config/artist.js'
import SectionHeading from './SectionHeading.jsx'

export default function Contact() {
  const { social } = artist
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="page-container contact-layout">
        <div className="contact-copy" data-reveal>
          <SectionHeading eyebrow="Let’s make it memorable" title={<>Your occasion.<br /><em>A beautiful sound.</em></>} />
          <p>Tell us a little about the moment you’re planning. We’ll take it from there.</p>
          <Link className="button button--gold" to="/booking">Start a booking enquiry <ArrowUpRight size={16} /></Link>
        </div>
        <div className="contact-details" data-reveal>
          <a className="contact-item" href={`mailto:${artist.email}`}>
            <span className="contact-icon"><Mail size={18} /></span>
            <span><small>Email</small><strong>{artist.email}</strong></span><ArrowUpRight size={15} />
          </a>
          <a className="contact-item" href={`tel:${artist.phone.replace(/[^\d+]/g, '')}`}>
            <span className="contact-icon"><Phone size={18} /></span><span><small>Phone</small><strong>{artist.phone}</strong></span><ArrowUpRight size={15} />
          </a>
          <a href={getWhatsAppUrl()} className="contact-item" aria-label="WhatsApp booking" target="_blank" rel="noreferrer">
            <span className="contact-icon"><MessageCircle size={18} /></span><span><small>WhatsApp</small><strong>Message {artist.name}</strong></span><ArrowUpRight size={15} />
          </a>
          <div className="social-row">
            <span className="eyebrow">Follow the sound</span>
            {[
              ['Instagram', social.instagram, <Instagram size={16} key="instagram" />],
              ['Facebook', social.facebook, <span key="facebook">f</span>],
              ['TikTok', social.tiktok, <span key="tiktok">♪</span>],
            ].map(([label, url, icon]) => url
              ? <a href={url} key={label} aria-label={label} target="_blank" rel="noreferrer">{icon}</a>
              : <span className="social-placeholder" key={label} aria-label={`${label} link to be added`}>{icon}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}
