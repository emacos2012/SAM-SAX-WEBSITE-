import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Services from '../components/Services.jsx'
import Gallery from '../components/Gallery.jsx'
import Events from '../components/Events.jsx'
import Contact from '../components/Contact.jsx'
import { artist } from '../config/artist.js'

export default function Home() {
  useEffect(() => {
    document.title = `${artist.name} — ${artist.tagline}`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.content = `${artist.name}: ${artist.tagline} Live saxophone for church ministration, birthdays, live bands, and special events.`
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Events />
      <Contact />
    </>
  )
}
