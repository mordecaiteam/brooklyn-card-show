import React from 'react'
import { Ticket } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import NextShow from '../components/NextShow'
import { business } from '../data/business'

export default function Events() {
  return <>
    <PageHeader title="Show Info and Admission">Everything you need before you visit.</PageHeader>
    <section className="section" aria-label="Show date">
      <div className="wrap"><NextShow /></div>
    </section>
    <section className="section band" aria-labelledby="admission-title">
      <div className="wrap" data-reveal>
        <h2 id="admission-title"><Ticket aria-hidden="true" />Admission</h2>
        <ul className="tile-grid">
          {business.admission.map((row) => <li key={row.label} className="tile"><strong className="tile-value">{row.value}</strong><span>{row.label}</span></li>)}
        </ul>
        <p className="note">Pay at the door on show day.</p>
      </div>
    </section>
    <section className="section" aria-labelledby="find-title">
      <div className="wrap" data-reveal>
        <h2 id="find-title">What You'll Find</h2>
        <ul className="tile-grid">
          {business.categories.map((category) => <li key={category} className="tile"><strong className="tile-value">{category}</strong><span>Buy, sell, and trade with local vendors and collectors.</span></li>)}
        </ul>
      </div>
    </section>
  </>
}
