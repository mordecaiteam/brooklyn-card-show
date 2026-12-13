import React from 'react'
import PageHeader from '../components/PageHeader'
import { business } from '../data/business'

export default function Privacy() {
  return <>
    <PageHeader title="Privacy Policy">Effective December 13, 2026</PageHeader>
    <section className="section">
      <div className="wrap prose legal">
        <h2>What this site collects</h2>
        <p>This website does not use accounts, cookies of its own, advertising, or analytics. Fonts and images are served from this website.</p>
        <h2>Contact form</h2>
        <p>The contact form does not send anything to us or store anything on this website. When you press Text Us, your device opens its messaging app with your name and message filled in. Nothing is sent until you send that text yourself, and it is then handled like any other text message to {business.phoneDisplay}.</p>
        <h2>Google Maps</h2>
        <p>Some pages include an embedded Google Maps map, and the Get Directions buttons open Google Maps or Apple Maps. When the map loads or you open those services, Google or Apple may receive information such as your IP address and may set cookies under their own privacy policies.</p>
        <h2>Other websites</h2>
        <p>Links to Instagram, TikTok, and our vendor registration form (Google Forms) open those services in a new tab. Their own privacy policies apply to anything you share there.</p>
        <h2>Hosting</h2>
        <p>Our hosting provider may keep standard server logs, such as IP addresses and the pages requested, to keep the website secure and working.</p>
        <h2>Questions</h2>
        <p>Call or text {business.phoneDisplay} with any questions about this policy. We may update it, and the date above shows the latest version.</p>
      </div>
    </section>
  </>
}
