import React from 'react'
import Splash from '../components/Splash'
import Hero from '../components/Hero'
import AboutUs from '../components/AboutUs'
import NextShow from '../components/NextShow'
import GalleryMarquee from '../components/GalleryMarquee'
import Organizers from '../components/Organizers'
import VisitSection from '../components/VisitSection'

export default function Home() {
  return <>
    <Splash />
    <Hero />
    <AboutUs />
    <section id="show" className="section band" aria-labelledby="show-title">
      <div className="wrap"><NextShow onHome /></div>
    </section>
    <GalleryMarquee />
    <Organizers />
    <VisitSection />
  </>
}
