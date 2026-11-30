import React, { useEffect, useRef, useState } from 'react'
import logo from '../assets/logos/brooklyn-card-show-logo.webp'
import background1 from '../assets/images/hero-background1.webp'
import background2 from '../assets/images/hero-background2.webp'
import background3 from '../assets/images/hero-background3.webp'
import background4 from '../assets/images/hero-background4.webp'
import heroVideo from '../assets/videos/hero.webm'
import mobileHeroVideo from '../assets/videos/hero-mobile.webm'
import { directions } from './siteLinks'

const backgrounds = [background1, background2, background3, background4]

function HeroSlideshow() {
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const timer = window.setTimeout(() => setSlide((slide + 1) % backgrounds.length), 1500)
    return () => window.clearTimeout(timer)
  }, [slide])

  return <>
    {backgrounds.map((source, index) => (
      <img key={source} className="hero-slide" data-current={index === slide} src={source} alt="" />
    ))}
    <div className="hero-pagination" role="group" aria-label="Hero slideshow" data-hero-pagination>
      {backgrounds.map((source, index) => (
        <button key={source} type="button" aria-label={`Show photo ${index + 1}`} aria-current={index === slide ? 'true' : undefined} onClick={() => setSlide(index)} />
      ))}
    </div>
  </>
}

export default function Hero() {
  const videoRef = useRef(null)
  const [showSlideshow, setShowSlideshow] = useState(false)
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

    video.muted = true
    let active = true
    video.play().catch(() => {
      if (active && video.paused) setShowSlideshow(true)
    })
    const timeout = window.setTimeout(() => {
      if (video.paused || video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) setShowSlideshow(true)
    }, 4000)
    const cancelTimeout = () => window.clearTimeout(timeout)
    video.addEventListener('playing', cancelTimeout, { once: true })

    return () => {
      active = false
      cancelTimeout()
      video.removeEventListener('playing', cancelTimeout)
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled || !showSlideshow) return
    const video = videoRef.current
    function retryFromCTA(event) {
      if (!(event.target instanceof Element) || !event.target.closest('a[href], button')) return
      if (event.target.closest('[data-hero-pagination]')) return
      if (video?.paused && !video.error) video.play().catch(() => {})
    }
    document.addEventListener('click', retryFromCTA, true)
    return () => document.removeEventListener('click', retryFromCTA, true)
  }, [enabled, showSlideshow])

  return <section id="home" className="hero" aria-labelledby="title">
    {enabled && <video ref={videoRef} src={videoSource} autoPlay muted loop playsInline preload="metadata" poster={background1} aria-hidden="true" onPlaying={() => setShowSlideshow(false)} onError={() => setShowSlideshow(true)} />}
    {enabled && showSlideshow && <HeroSlideshow />}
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
