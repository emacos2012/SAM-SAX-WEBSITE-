import { ArrowUpRight } from 'lucide-react'
import { artist } from '../config/artist.js'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="page-container about-grid">
        <div className="about-visual">
          <img
            src="/images/sam-sax-about.jpg"
            alt="SAM SAX standing with his saxophone"
            loading="lazy"
          />
          <div className="image-caption"><span>01 /</span> SAM SAX</div>
          <div className="about-stamp" aria-hidden="true"><span>SAM</span><span>SAX</span></div>
        </div>
        <div className="about-copy" data-reveal>
          <SectionHeading eyebrow={artist.tagline} title={<>Meet<br /><em>{artist.name}.</em></>} />
          <p className="lead-copy">{artist.biography}</p>
          <p>{artist.philosophy}</p>
          <div className="genre-block">
            <span className="eyebrow">Live saxophone for</span>
            <div className="genre-list">{['Church ministration', 'Birthdays', 'Live bands', 'Special events'].map((item) => <span key={item}>{item}</span>)}</div>
          </div>
          <a href="#services" className="text-link">Discover the experience <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}
