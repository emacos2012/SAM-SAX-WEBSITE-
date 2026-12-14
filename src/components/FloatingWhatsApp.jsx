import { MessageCircle } from 'lucide-react'
import { artist, getWhatsAppUrl } from '../config/artist.js'

export default function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label={`WhatsApp ${artist.name} to enquire about a booking`}
    >
      <MessageCircle size={20} />
      <span>Book on WhatsApp</span>
    </a>
  )
}
