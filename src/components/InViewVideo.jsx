import React, { useEffect, useRef, useState } from 'react'

// Muted looping clip that only loads and plays while it is on screen.
export default function InViewVideo({ src, poster, className, label }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video || !('IntersectionObserver' in window)) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    }, { rootMargin: '100px' })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return <div className={`media-frame ${className ?? ''}`} data-loaded={ready || failed}>
    {!ready && !failed && <span className="media-loading" role="status">Loading video</span>}
    {failed
      ? <img src={poster} alt={label} />
      : <video ref={ref} src={visible || ready ? src : undefined} poster={poster} muted loop playsInline preload="none" aria-label={label}
          onLoadedData={() => setReady(true)} onError={() => setFailed(true)} />}
  </div>
}
