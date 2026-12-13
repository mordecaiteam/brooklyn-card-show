import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import logo from '../assets/logos/brooklyn-card-show-logo.webp'
import background1 from '../assets/images/hero-background1.webp'
import background2 from '../assets/images/hero-background2.webp'
import background3 from '../assets/images/hero-background3.webp'
import background4 from '../assets/images/hero-background4.webp'
import desktopVideo from '../assets/videos/hero-desktop.webm'
import mobileVideo from '../assets/videos/hero-mobile-720.webm'
import mobileLiteVideo from '../assets/videos/hero-mobile.webm'
import DirectionsButton from './DirectionsButton'

const slides = [background1, background2, background3, background4]

// Fallback when the video cannot autoplay (for example, Low Power Mode). Fades every two seconds.
function HeroSlideshow() {
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    const timer = window.setTimeout(() => setSlide((slide + 1) % slides.length), 2000)
    return () => window.clearTimeout(timer)
  }, [slide])

  return <>
    {slides.map((source, index) => <img key={source} className="hero-media hero-slide" data-current={index === slide} src={source} alt="" />)}
    <div className="hero-dots" role="group" aria-label="Slideshow photos">
      {slides.map((source, index) => <button key={source} type="button" aria-label={`Show photo ${index + 1}`} aria-current={index === slide ? 'true' : undefined} onClick={() => setSlide(index)} />)}
    </div>
  </>
}

// Phones get a 720p portrait clip, or the lighter 480p clip on Data Saver or a slow connection.
// Wider screens get a 16:9 crop of the same footage.
function pickVideo() {
  if (!window.matchMedia('(max-width: 760px)').matches) return desktopVideo
  const connection = navigator.connection
  const slow = connection && (connection.saveData || ['slow-2g', '2g', '3g'].includes(connection.effectiveType))
  return slow ? mobileLiteVideo : mobileVideo
}

function HeroVideo() {
  const videoRef = useRef(null)
  const [source, setSource] = useState(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setSource(pickVideo())
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !source) return
    video.muted = true
    video.play().catch(() => setFallback(true))
    const timeout = window.setTimeout(() => {
      if (video.paused) setFallback(true)
    }, 4000)
    // Browsers that block autoplay usually allow playback after the first tap.
    const retry = () => { if (video.paused && !video.error) video.play().catch(() => {}) }
    document.addEventListener('pointerdown', retry, { once: true })
    return () => {
      window.clearTimeout(timeout)
      document.removeEventListener('pointerdown', retry)
    }
  }, [source])

  if (!source) return null
  return <>
    <video ref={videoRef} className="hero-media" src={source} autoPlay muted loop playsInline preload="auto" aria-hidden="true"
      data-hidden={fallback} onPlaying={() => setFallback(false)} onError={() => setFallback(true)} />
    {fallback && <HeroSlideshow />}
  </>
}

export default function Hero() {
  return <section id="home" className="hero" aria-labelledby="hero-title">
    <HeroVideo />
    <div className="wrap hero-layout">
      <div className="hero-copy">
        <h1 id="hero-title">Brooklyn brings<br />the heat</h1>
        <p className="hero-lede">Hunt for rare pulls, flip through vintage cards, and trade with Brooklyn collectors in Bay Ridge.</p>
        <div className="actions">
          <Link className="button primary" to="/events">Join Event</Link>
          <DirectionsButton className="button secondary" />
        </div>
      </div>
      <img className="hero-logo" src={logo} width="256" height="256" alt="" fetchPriority="high" />
    </div>
  </section>
}
