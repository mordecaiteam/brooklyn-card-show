import React from 'react'
import LazyPhoto from './LazyPhoto'
import flyer from '../assets/images/december-show.webp'
import { directions, vendorRegistration } from './siteLinks'

export default function Events() {
  return <section id="show" className="section event patterned" aria-labelledby="event-title">
    <div className="wrap" data-reveal>
      <h2 id="event-title">Next Event</h2>
      <div className="event-card">
        <LazyPhoto className="event-poster" src={flyer} alt="December 5 Brooklyn Card Show holiday flyer" width={447} height={447} />
        <div className="event-copy">
          <h3>December 5, 2026</h3>
          <p>Saturday · 10 AM–4 PM</p>
          <p>St. Patrick's Academy<br />401 97th Street, Brooklyn, NY 11209</p>
          <div id="admission" tabIndex="-1" className="admission">
            <p><strong>$5 admission</strong></p>
            <p>Kids under 12 and first responders enter free.</p>
          </div>
          <div className="actions"><a className="button primary" href={directions} target="_blank" rel="noopener noreferrer">Get Directions</a><a className="button secondary" href={vendorRegistration} target="_blank" rel="noopener noreferrer">Vendor Registration</a></div>
        </div>
      </div>
    </div>
  </section>
}
