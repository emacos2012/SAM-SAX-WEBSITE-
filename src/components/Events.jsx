import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from './SectionHeading.jsx'
import { artist } from '../config/artist.js'

export default function Events() {
  return (
    <section className="events-section section-pad" id="events">
      <div className="page-container">
        <SectionHeading eyebrow="Where to find the music" title={<>The next note<br /><em>is yours to book.</em></>} description="Upcoming public performances will be shared here as dates are confirmed." />
        <div className="events-empty" data-reveal>
          <div className="event-icon"><CalendarDays size={22} /></div>
          <span className="eyebrow">No dates announced</span>
          <h3>A gathering could start here.</h3>
          <p>There are no upcoming public events to share right now. For a private performance or event enquiry, get in touch with {artist.name}.</p>
          <Link className="button button--outline" to="/booking">Enquire about a date <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  )
}
