export const artist = {
  name: 'SAM SAX',
  tagline: 'THE SOUND OF ELEGANCE.',
  role: 'Professional saxophonist',
  biography: '[Artist biography to be added.]',
  philosophy: '[Artist performance philosophy to be added.]',
  phone: '+234 813 200 9568',
  whatsappNumber: '2348132009568',
  email: 'Samueloluwadarasimi935@gmail.com',
  social: {
    instagram: '',
    facebook: '',
    tiktok: 'https://www.tiktok.com/@sam.sax001',
  },
}

export const bookingEnquiryMessage =
  'Hello SAM SAX, I would like to enquire about booking you for an event. Please share your availability and booking details.'

export function getWhatsAppUrl(message = bookingEnquiryMessage) {
  return `https://wa.me/${artist.whatsappNumber}?text=${encodeURIComponent(message)}`
}
