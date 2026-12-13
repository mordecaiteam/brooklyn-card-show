import React, { useState } from 'react'
import { business } from '../data/business'
import { maps } from '../data/business'

export default function MapEmbed() {
  const [loaded, setLoaded] = useState(false)
  return <div className="map-frame" data-loaded={loaded}>
    {!loaded && <span className="media-loading" role="status">Loading Google Maps</span>}
    <iframe title={`Map to ${business.venue}`} src={maps.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" onLoad={() => setLoaded(true)} />
  </div>
}
