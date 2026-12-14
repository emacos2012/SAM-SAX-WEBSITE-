const unavailableMessage =
  'Your message has not been sent. Booking submissions are not connected yet. Please contact the artist directly once contact details are added.'

export async function submitBooking(booking) {
  if (!booking || typeof booking !== 'object') {
    throw new TypeError('A valid booking request is required.')
  }

  // Replace this explicit integration boundary with a Supabase insert when configured.
  throw new Error(unavailableMessage)
}
