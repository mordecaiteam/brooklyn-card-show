import React from 'react'
import PageHeader from '../components/PageHeader'
import ContactLinks from '../components/ContactLinks'
import ContactForm from '../components/ContactForm'
import MapEmbed from '../components/MapEmbed'
import BrandIcon from '../components/BrandIcon'
import { business, fullAddress, maps } from '../data/business'

export default function Contact() {
  return <>
    <PageHeader title="Contact Us">Questions about admission or a vendor table? Text or call and we'll get back to you.</PageHeader>
    <section className="section" aria-labelledby="reach-title">
      <div className="wrap split" data-reveal>
        <div>
          <h2 id="reach-title">Reach Us</h2>
          <ContactLinks />
        </div>
        <div>
          <h2>Send a Text</h2>
          <ContactForm />
        </div>
      </div>
    </section>
    <section className="section band" aria-labelledby="map-title">
      <div className="wrap" data-reveal>
        <h2 id="map-title">Find the Venue</h2>
        <p className="map-address">{business.venue}, {fullAddress}</p>
        <MapEmbed />
        <div className="actions visit-actions">
          <a className="button primary" href={maps.google} target="_blank" rel="noopener noreferrer"><BrandIcon name="googlemaps" size={18} />Google Maps</a>
          <a className="button secondary" href={maps.apple} target="_blank" rel="noopener noreferrer"><BrandIcon name="apple" size={18} />Apple Maps</a>
        </div>
      </div>
    </section>
  </>
}
