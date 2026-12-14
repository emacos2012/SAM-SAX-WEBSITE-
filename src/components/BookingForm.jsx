import { useState } from 'react'
import { AlertCircle, CheckCircle2, LoaderCircle } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { submitBooking } from '../services/bookingService.js'

const categories = [
  'Church ministration',
  'Surprise birthday',
  'Live band engagement',
  'Wedding',
  'Corporate event',
  'Private celebration',
  'Private & corporate events',
  'Other',
]

export default function BookingForm() {
  const [searchParams] = useSearchParams()
  const requestedType = searchParams.get('eventType')
  const initialType = categories.includes(requestedType) ? requestedType : ''
  const [status, setStatus] = useState({ kind: 'idle', message: '' })
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return
    setStatus({ kind: 'idle', message: '' })
    const form = event.currentTarget
    const formData = new FormData(form)
    const booking = Object.fromEntries(formData.entries())
    const phone = String(booking.phone || '').trim()
    if (!/^[+()\d\s.-]{7,20}$/.test(phone) || phone.replace(/\D/g, '').length < 7) {
      setStatus({ kind: 'error', message: 'Enter a valid phone number with at least 7 digits.' })
      form.elements.phone.focus()
      return
    }
    if (booking.eventDate && booking.eventDate < new Date().toISOString().slice(0, 10)) {
      setStatus({ kind: 'error', message: 'Please choose a date that is today or later.' })
      form.elements.eventDate.focus()
      return
    }
    setSubmitting(true)
    try {
      await submitBooking(booking)
      setStatus({ kind: 'success', message: 'Your booking request has been submitted.' })
      form.reset()
    } catch (error) {
      setStatus({ kind: 'error', message: error instanceof Error ? error.message : 'We could not submit your request. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">
          <span>Full name <b>*</b></span>
          <input name="fullName" type="text" autoComplete="name" placeholder="Your name" required maxLength={120} />
        </label>
        <label className="form-field">
          <span>Email address <b>*</b></span>
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
        </label>
        <label className="form-field">
          <span>Phone number <b>*</b></span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" required maxLength={20} />
        </label>
        <label className="form-field">
          <span>Event category <b>*</b></span>
          <select name="eventType" defaultValue={initialType} required>
            <option value="" disabled>Select an event type</option>
            {categories.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
        </label>
        <label className="form-field">
          <span>Event date <b>*</b></span>
          <input name="eventDate" type="date" min={new Date().toISOString().slice(0, 10)} required />
        </label>
        <label className="form-field">
          <span>Event duration <b>*</b></span>
          <select name="duration" defaultValue="" required>
            <option value="" disabled>Select a duration</option>
            <option>Up to 1 hour</option>
            <option>1–2 hours</option>
            <option>2–4 hours</option>
            <option>More than 4 hours</option>
            <option>To be discussed</option>
          </select>
        </label>
        <label className="form-field form-field--full">
          <span>Event location <b>*</b></span>
          <input name="location" type="text" autoComplete="street-address" placeholder="City, venue, or event address" required maxLength={200} />
        </label>
        <label className="form-field form-field--full">
          <span>Tell us a little more</span>
          <textarea name="details" rows="5" maxLength={2000} placeholder="Share any details that will help us understand your event." />
          <small>Optional · Up to 2,000 characters</small>
        </label>
      </div>
      {status.message && (
        <div className={`form-message form-message--${status.kind}`} role={status.kind === 'error' ? 'alert' : 'status'}>
          {status.kind === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{status.message}</span>
        </div>
      )}
      <div className="form-submit-row">
        <p>Your enquiry is not stored until a booking backend is connected.</p>
        <button className="button button--gold" type="submit" disabled={submitting}>
          {submitting ? <><LoaderCircle className="spin" size={16} /> Sending…</> : <>Send an enquiry <span aria-hidden="true">↗</span></>}
        </button>
      </div>
    </form>
  )
}
