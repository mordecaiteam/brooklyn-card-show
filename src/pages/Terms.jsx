import React from 'react'
import PageHeader from '../components/PageHeader'
import { business } from '../data/business'

export default function Terms() {
  return <>
    <PageHeader title="Terms of Service">Effective December 13, 2026</PageHeader>
    <section className="section">
      <div className="wrap prose legal">
        <h2>Using this website</h2>
        <p>This website shares information about {business.name}. By using it, you agree to these terms.</p>
        <h2>Show details</h2>
        <p>Dates, hours, admission, and vendor details can change. Check our Instagram or call {business.phoneDisplay} before you travel. Admission is paid at the door on show day.</p>
        <h2>Buying, selling, and trading</h2>
        <p>Vendors at the show are independent sellers. Any purchase, sale, or trade is between you and the vendor.</p>
        <h2>Vendor registration</h2>
        <p>Vendor registration is handled through a Google Form. Submitting the form is a request for a table, and a table is confirmed only when we confirm it with you.</p>
        <h2>Content</h2>
        <p>Photos, video, logos, and text on this website belong to {business.name} or are used with permission. Please do not reuse them without asking.</p>
        <h2>Other websites</h2>
        <p>Links to Google Maps, Apple Maps, Instagram, TikTok, and Google Forms go to services we do not control, and their own terms apply.</p>
        <h2>No warranty</h2>
        <p>We work to keep this website accurate, but it is provided as is, without warranties of any kind.</p>
        <h2>Contact</h2>
        <p>Questions about these terms? Call or text {business.phoneDisplay}.</p>
      </div>
    </section>
  </>
}
