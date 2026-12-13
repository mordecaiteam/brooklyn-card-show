import React, { useState } from 'react'

export default function LazyPhoto({ src, alt, width, height, className, sizes, eager = false }) {
  const [loaded, setLoaded] = useState(false)
  return <div className={`media-frame ${className ?? ''}`} data-loaded={loaded}>
    {!loaded && <span className="media-loading" role="status">Loading image</span>}
    <img src={src} alt={alt} width={width} height={height} sizes={sizes} loading={eager ? 'eager' : 'lazy'} decoding="async"
      ref={(img) => { if (img?.complete && img.naturalWidth) setLoaded(true) }}
      onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} />
  </div>
}
