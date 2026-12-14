import { useEffect } from 'react'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import BookingForm from '../components/BookingForm.jsx'
import { artist, getWhatsAppUrl } from '../config/artist.js'

export default function Booking() {
  useEffect(() => {
    document.title = `Booking — ${artist.name}`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.content = `Enquire about booking ${artist.name} for your event. ${artist.tagline}`
  }, [])

  return (
    <section className="booking-page">
      <div className="booking-page-visual" aria-hidden="true" />
      <div className="page-container booking-page-inner">
        <Link className="back-link" to="/"><ArrowLeft size={15} /> Back to the experience</Link>
        <div className="booking-intro" data-reveal>
          <span className="eyebrow">{artist.name} · {artist.tagline}</span>
          <h1>Begin with a<br /><em>conversation.</em></h1>
          <p>Share a few details about your event. To enquire directly, call {artist.phone} or message {artist.name} on WhatsApp.</p>
          <div className="booking-direct-contact">
            <a className="button button--outline" href={`tel:${artist.phone.replace(/[^\d+]/g, '')}`}>Call {artist.phone}</a>
            <a className="button button--gold" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">WhatsApp {artist.name}</a>
          </div>
        </div>
        <div className="booking-panel" data-reveal>
          <div className="booking-panel-heading">
            <div><span className="eyebrow">Booking enquiry</span><h2>Tell us about your event</h2></div>
            <span className="secure-note"><ShieldCheck size={16} /> Private enquiry</span>
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  )
}
