import React, { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

// Native dialog: closes with the X, a click on empty space, or Escape.
export default function Lightbox({ item, onClose }) {
  const dialog = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setLoaded(false)
    setFailed(false)
    if (item && !dialog.current.open) dialog.current.showModal()
    if (!item && dialog.current.open) dialog.current.close()
  }, [item])

  return <dialog ref={dialog} className="lightbox" aria-label={item?.alt ?? 'Enlarged photo'} onClose={onClose}
    onClick={(event) => { if (event.target === event.currentTarget || event.target.classList.contains('lightbox-stage')) dialog.current.close() }}>
    <button type="button" className="icon-button lightbox-close" aria-label="Close" onClick={() => dialog.current.close()}><X aria-hidden="true" /></button>
    {item && <div className="lightbox-stage">
      {!loaded && <span className="media-loading" role="status">{item.type === 'video' && !failed ? 'Loading video' : 'Loading image'}</span>}
      {item.type === 'video' && !failed
        ? <video key={item.full} src={item.full} poster={item.thumb} controls autoPlay playsInline preload="auto" aria-label={item.alt}
            onLoadedData={() => setLoaded(true)} onError={() => setFailed(true)} />
        : <img key={item.full} src={failed ? item.thumb : item.full} alt={item.alt} onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} />}
    </div>}
  </dialog>
}
