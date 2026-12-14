import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../data/servicesData.js'
import SectionHeading from './SectionHeading.jsx'

export default function Services() {
  return (
    <section className="services-section section-pad" id="services">
      <div className="page-container">
        <div className="services-intro">
          <div data-reveal><SectionHeading eyebrow="The live experience" title={<>Soundtrack your<br /><em>most meaningful moments.</em></>} /></div>
          <p>Every gathering has its own rhythm. Find the performance that feels right for yours.</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" data-reveal key={service.id}>
              <div className="service-image">
                <img src={service.image} alt={service.alt} loading="lazy" />
                <span className="service-number">0{index + 1}</span>
              </div>
              <div className="service-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link className="service-link" to={`/booking?eventType=${encodeURIComponent(service.category)}`}>
                  {service.cta} <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
