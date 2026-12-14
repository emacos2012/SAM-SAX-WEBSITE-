import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { artist } from '../config/artist.js'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image" aria-hidden="true">
        <img src="/images/sam-sax-performance-01.jpg" alt="" loading="eager" />
      </div>
      <div className="hero-content page-container">
        <span className="hero-kicker"><span /> {artist.tagline}</span>
        <h1>Music that speaks<br />beyond <em>words.</em></h1>
        <p>Church ministration · Surprise birthdays · Live bands · Special events</p>
        <div className="hero-actions">
          <Link className="button button--gold" to="/booking">Book a performance <ArrowRight size={16} /></Link>
          <a className="button button--outline" href="#gallery">Explore the gallery <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className="hero-signature" aria-hidden="true">{artist.name}</div>
      <a className="scroll-cue" href="#about"><span>Scroll to discover</span><ArrowDown size={16} /></a>
      <div className="hero-index" aria-hidden="true">01 <span /> 04</div>
    </section>
  )
}
