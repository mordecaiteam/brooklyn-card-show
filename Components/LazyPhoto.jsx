import React, { useState } from 'react'

export default function LazyPhoto({ src, alt, width, height, className }) {
  const [loading, setLoading] = useState(true)
  return <div className={className} aria-busy={loading}>
    {loading && <div className="skeleton" aria-hidden="true" />}
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" onLoad={() => setLoading(false)} onError={() => setLoading(false)} />
  </div>
}
