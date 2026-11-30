import React, { useLayoutEffect } from 'react'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import AboutUs from '../Components/AboutUs'
import MeetTheOrganizers from '../Components/MeetTheOrganizers'
import Events from '../Components/Events'
import ContactUs from '../Components/ContactUs'
import Footer from '../Components/Footer'

export default function Home() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    function reveal(entries, observer) {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      }
    }

    const observer = new IntersectionObserver(reveal, { rootMargin: '-72px 0px -32px 0px' })
    for (const element of document.querySelectorAll('[data-reveal]')) {
      element.classList.add('reveal-pending')
      observer.observe(element)
    }

    const about = document.querySelector('.card-feature')
    const aboutObserver = new IntersectionObserver(reveal, { rootMargin: '-72px 0px -112px 0px' })
    const observeAbout = () => aboutObserver.observe(about)
    if (about && window.location.hash !== '#about') {
      about.classList.add('reveal-pending')
      window.addEventListener('scroll', observeAbout, { once: true, passive: true })
    }

    return () => {
      window.removeEventListener('scroll', observeAbout)
      observer.disconnect()
      aboutObserver.disconnect()
    }
  }, [])
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Navbar />
    <main id="main">
      <Hero />
      <AboutUs />
      <MeetTheOrganizers />
      <Events />
      <ContactUs />
    </main>
    <Footer />
  </>
}
