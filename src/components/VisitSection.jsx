import React from 'react'
import { Clock, Phone } from 'lucide-react'
import MapEmbed from './MapEmbed'
import DirectionsButton from './DirectionsButton'
import { business, telHref } from '../data/business'

export default function VisitSection() {
  return <section className="section" aria-labelledby="visit-title">
    <div className="wrap" data-reveal>
      <h2 id="visit-title">Visit the Show</h2>
      <MapEmbed />
      <div className="actions visit-actions">
        <a className="button primary" href={telHref}><Phone size={18} aria-hidden="true" />Call {business.phoneDisplay}</a>
        <DirectionsButton />
      </div>
      <dl className="hours">
        {business.hours.map((row) => <div key={row.label}><dt><Clock size={18} aria-hidden="true" />{row.label}</dt><dd>{row.value}</dd></div>)}
      </dl>
    </div>
  </section>
}
