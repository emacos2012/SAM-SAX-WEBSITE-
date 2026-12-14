import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react'
import { galleryCategories, galleryItems } from '../data/galleryData.js'
import SectionHeading from './SectionHeading.jsx'

export default function Gallery() {
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)
  const visibleItems = category === 'All' ? galleryItems : galleryItems.filter((item) => item.category === category)

  useEffect(() => {
    if (!selected) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [selected])

  return (
    <section className="gallery-section section-pad" id="gallery">
      <div className="page-container">
        <div className="gallery-heading" data-reveal>
          <SectionHeading eyebrow="The artist in sound & image" title={<>Meet the music<br /><em>of SAM SAX.</em></>} />
          <p>Artist-supplied photographs and performance videos. No event locations or occasions are inferred.</p>
        </div>
        <div className="gallery-filters" role="group" aria-label="Filter gallery">
          {galleryCategories.map((item) => (
            <button type="button" className={category === item ? 'filter-chip filter-chip--active' : 'filter-chip'} key={item} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {visibleItems.map((item, index) => (
            <button
              className={`gallery-item${index === 0 ? ' gallery-item--wide' : ''}`}
              data-reveal
              type="button"
              onClick={() => setSelected(item)}
              key={item.id}
              aria-label={`Open ${item.title} ${item.videoUrl ? 'video' : 'image'}`}
            >
              <img src={item.image} alt={item.alt} loading="lazy" />
              <span className="gallery-overlay"><span>{item.category}</span><strong>{item.title}</strong><ArrowRight size={18} /></span>
              {item.videoUrl && <span className="gallery-play" aria-hidden="true"><Play size={14} fill="currentColor" /></span>}
            </button>
          ))}
        </div>
      </div>
      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}>
          <button className="lightbox-close" type="button" onClick={() => setSelected(null)} aria-label="Close image"><X /></button>
          <button
            className="lightbox-nav lightbox-nav--prev"
            type="button"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation()
              const index = visibleItems.findIndex((item) => item.id === selected.id)
              setSelected(visibleItems[(index - 1 + visibleItems.length) % visibleItems.length])
            }}
          ><ArrowLeft /></button>
          <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
            {selected.videoUrl
              ? <video controls autoPlay poster={selected.image} aria-label={selected.title}><source src={selected.videoUrl} />Video playback is not supported by this browser.</video>
              : <img src={selected.image} alt={selected.alt} />}
            <figcaption><span>{selected.category}</span><strong>{selected.title}</strong><small>{selected.videoUrl ? 'Artist-supplied video' : 'Artist-supplied photograph'}</small></figcaption>
          </figure>
          <button
            className="lightbox-nav lightbox-nav--next"
            type="button"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation()
              const index = visibleItems.findIndex((item) => item.id === selected.id)
              setSelected(visibleItems[(index + 1) % visibleItems.length])
            }}
          ><ArrowRight /></button>
        </div>
      )}
    </section>
  )
}
