import React, { useId, useRef } from 'react'
import { Navigation, X } from 'lucide-react'
import BrandIcon from './BrandIcon'
import { business, fullAddress, maps } from '../data/business'

// Opens a native dialog so visitors can pick Google Maps or Apple Maps.
export default function DirectionsButton({ className = 'button secondary' }) {
  const dialog = useRef(null)
  const titleId = useId()
  const close = () => dialog.current?.close()
  return <>
    <button type="button" className={className} onClick={() => dialog.current?.showModal()}><Navigation size={18} aria-hidden="true" />Get Directions</button>
    <dialog ref={dialog} className="sheet" aria-labelledby={titleId} onClick={(event) => { if (event.target === dialog.current) close() }}>
      <div className="sheet-body">
        <button type="button" className="icon-button sheet-close" aria-label="Close" onClick={close}><X aria-hidden="true" /></button>
        <h2 id={titleId}>Get Directions</h2>
        <p>{business.venue}<br />{fullAddress}</p>
        <div className="actions">
          <a className="button primary" href={maps.google} target="_blank" rel="noopener noreferrer" onClick={close}><BrandIcon name="googlemaps" size={18} />Google Maps</a>
          <a className="button secondary" href={maps.apple} target="_blank" rel="noopener noreferrer" onClick={close}><BrandIcon name="apple" size={18} />Apple Maps</a>
        </div>
      </div>
    </dialog>
  </>
}
