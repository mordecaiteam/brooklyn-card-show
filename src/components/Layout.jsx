import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import MobileCallButton from './MobileCallButton'
import { business } from '../data/business'
import { getPageMeta } from '../data/seo'

function setMeta(selector, attr, value) {
  const element = document.head.querySelector(selector)
  if (element) element.setAttribute(attr, value)
}

// Keeps the title, description, and canonical link in step after client navigation.
function usePageMeta(pathname) {
  useEffect(() => {
    const meta = getPageMeta(pathname)
    document.title = meta.title
    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    if (meta.path) {
      const url = business.siteUrl + (meta.path === '/' ? '/' : meta.path)
      setMeta('link[rel="canonical"]', 'href', url)
      setMeta('meta[property="og:url"]', 'content', url)
    }
  }, [pathname])
}

// Fades sections in the first time they enter the viewport.
function useReveal(pathname) {
  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-reveal]:not(.is-revealed)')]
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-revealed'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px' })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])
}

function useScrollOnNavigate(pathname, hash) {
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  usePageMeta(pathname)
  useReveal(pathname)
  useScrollOnNavigate(pathname, hash)

  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Navbar />
    <main id="main" tabIndex={-1}><Outlet /></main>
    <Footer />
    <MobileCallButton />
  </>
}
