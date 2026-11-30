import React, { useEffect, useRef, useState } from 'react'
import logo from '../assets/logos/brooklyn-card-show-logo.webp'
import poster from '../assets/images/hero-poster.webp'
import heroVideo from '../assets/videos/hero.webm'
import mobileHeroVideo from '../assets/videos/hero-mobile.webm'
import { directions } from './siteLinks'

export default function Hero() {
  const videoRef = useRef(null)
  const [videoSource] = useState(() => window.matchMedia('(max-width: 760px)').matches ? mobileHeroVideo : heroVideo)
  const [enabled, setEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setEnabled(!motion.matches)
    sync()
    motion.addEventListener('change', sync)
    return () => motion.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Request muted playback on mount so startup does not depend on a scroll.
    video.muted = true
    video.play().catch(() => {
      // The poster remains visible if the browser blocks autoplay.
    })
  }, [enabled])

  return <section id="home" className="hero" aria-labelledby="title">
    {enabled && <video ref={videoRef} autoPlay muted loop playsInline preload="metadata" poster={poster} aria-hidden="true">
      <source src={videoSource} type="video/webm" />
    </video>}
    <div className="wrap hero-layout">
      <div className="hero-copy">
        <h1 id="title">Brooklyn brings<br />the heat</h1>
        <p className="slogan">Hunt for rare pulls, flip through vintage cards, and trade with Brooklyn collectors.</p>
        <div className="actions">
          <a className="button primary" href="#show">Join Show</a>
          <a className="button secondary" href={directions} target="_blank" rel="noopener noreferrer">Get Directions</a>
        </div>
      </div>
      <img className="hero-logo" src={logo} width="256" height="256" alt="The Brooklyn Card Show" />
    </div>
  </section>
}
