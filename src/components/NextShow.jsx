import React, { useState } from 'react'
import { Link } from 'react-router'
import { CalendarDays, Clock, MapPin, Maximize2, Star, Ticket } from 'lucide-react'
import LazyPhoto from './LazyPhoto'
import Lightbox from './Lightbox'
import BrandIcon from './BrandIcon'
import { business, formatEventDate, formatTime, fullAddress, getShowStatus } from '../data/business'

export default function NextShow({ headingLevel = 'h2', onHome = false }) {
  const Heading = headingLevel
  const [enlarged, setEnlarged] = useState(null)
  const { upcoming, last } = getShowStatus()
  const event = upcoming ?? last
  if (!event) return null
  const date = formatEventDate(event)
  const flyerAlt = `${business.name} flyer for ${date.short} at ${business.venue}`

  return <div className="show-card" data-reveal>
    <button type="button" className="show-flyer" onClick={() => setEnlarged({ type: 'image', full: event.flyer, thumb: event.thumb, alt: flyerAlt })} aria-label={`Enlarge flyer: ${flyerAlt}`}>
      <LazyPhoto src={event.thumb} alt="" width={event.width} height={event.height} />
      <span className="enlarge-badge" aria-hidden="true"><Maximize2 size={16} /><span>Enlarge</span></span>
    </button>
    <div className="show-copy">
      <Heading id="show-title">{upcoming ? 'Next Show' : 'Next Show Date Coming Soon'}</Heading>
      {!upcoming && <p>Follow <a className="text-link" href={business.social.instagram.url} target="_blank" rel="noopener noreferrer">{business.social.instagram.handle}</a> on Instagram for the next date.</p>}
      <dl className="show-facts show-when">
        <div><dt><CalendarDays size={18} aria-hidden="true" />{upcoming ? 'Date' : 'Last show'}</dt><dd>{upcoming ? date.long : date.short}</dd></div>
        <div><dt><Clock size={18} aria-hidden="true" />Hours</dt><dd>{formatTime(event.start)} - {formatTime(event.end)}</dd></div>
      </dl>
      <dl className="show-facts show-details">
        <div className="span-2"><dt><MapPin size={18} aria-hidden="true" />Venue</dt><dd>{business.venue}, {fullAddress}</dd></div>
        {onHome && <div className="span-2"><dt><Ticket size={18} aria-hidden="true" />Admission</dt><dd>{business.admission.map((row) => `${row.label} ${row.value}`).join(' - ')}</dd></div>}
        {upcoming && event.highlights.length > 0 && <div className="span-2"><dt><Star size={18} aria-hidden="true" />Highlights</dt><dd>{event.highlights.join(' - ')}</dd></div>}
      </dl>
      <div className="actions">
        <a className="button primary" href={business.vendorRegistration} target="_blank" rel="noopener noreferrer">Vendor Registration</a>
        {onHome && <Link className="button secondary" to="/events">Event Details</Link>}
        {!upcoming && <a className="button secondary" href={business.social.instagram.url} target="_blank" rel="noopener noreferrer"><BrandIcon name="instagram" size={18} />Follow</a>}
      </div>
    </div>
    <Lightbox item={enlarged} onClose={() => setEnlarged(null)} />
  </div>
}
