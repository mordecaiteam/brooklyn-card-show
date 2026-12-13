import React from 'react'
import LazyPhoto from './LazyPhoto'
import organizers from '../assets/images/about-us.webp'
import { business } from '../data/business'

export default function Organizers() {
  return <section className="section" aria-labelledby="organizers-title">
    <div className="wrap split" data-reveal>
      <div className="prose">
        <h2 id="organizers-title">Meet the Organizers</h2>
        <p>{business.organizer} organizes The Brooklyn Card Show in Bay Ridge with support from {business.partner}, a neighborhood card shop. Together they bring local dealers and collectors into the same room to share what they collect and meet others in the hobby.</p>
      </div>
      <LazyPhoto className="organizers-photo" src={organizers} alt="The organizers posing in front of The Brooklyn Card Show backdrop" width={640} height={850} />
    </div>
  </section>
}
