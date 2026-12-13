import React, { useEffect, useState } from 'react'
import logo from '../assets/logos/brooklyn-card-show-logo.webp'
import robinson from '../assets/images/about-card-1.webp'
import jordan from '../assets/images/about-card-2.webp'
import brees from '../assets/images/about-card-3.webp'

// 2-second intro on fresh home page loads. index.html adds the `splash` class to <html>
// before first paint (home path, no hash or #home, motion allowed), so the overlay is
// driven purely by CSS and finishes on time whether or not the hero video plays.
const DURATION = 2000

export default function Splash() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (!root.classList.contains('splash')) {
      setDone(true)
      return
    }
    const started = Number(root.dataset.splashStart) || performance.now()
    const remaining = Math.max(0, DURATION - (performance.now() - started))
    const timer = window.setTimeout(() => {
      root.classList.remove('splash')
      setDone(true)
    }, remaining + 50)
    return () => window.clearTimeout(timer)
  }, [])

  if (done) return null
  return <div className="splash-overlay" aria-hidden="true" inert>
    <div className="splash-band splash-band-top"><span className="splash-sweep" /></div>
    <div className="splash-band splash-band-bottom"><span className="splash-streak splash-streak-left" /><span className="splash-streak splash-streak-right" /></div>
    <div className="splash-stage">
      <div className="splash-cards">
        <img className="splash-card splash-left" src={jordan} width="353" height="499" alt="" />
        <img className="splash-card splash-right" src={brees} width="468" height="654" alt="" />
        <img className="splash-card splash-center" src={robinson} width="461" height="660" alt="" />
      </div>
      <div className="splash-logo">
        <img src={logo} width="256" height="256" alt="" />
      </div>
    </div>
  </div>
}
