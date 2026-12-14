import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="not-found page-container">
      <span className="eyebrow">404 · Page not found</span>
      <h1>This note went<br /><em>somewhere else.</em></h1>
      <Link to="/" className="button button--gold">Return home <span aria-hidden="true">↗</span></Link>
    </section>
  )
}
