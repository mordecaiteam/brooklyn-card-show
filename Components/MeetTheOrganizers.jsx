import React from 'react'
import LazyPhoto from './LazyPhoto'
import organizers from '../assets/images/about-us.webp'

export default function MeetTheOrganizers() {
  return <section id="organizers" className="section patterned" aria-labelledby="organizers-title">
    <div className="wrap about" data-reveal>
      <div className="about-copy">
        <h2 id="organizers-title">Meet the Organizers</h2>
        <p>Chris Pohore organizes The Brooklyn Card Show in Bay Ridge with support from Big Slab Daddy, a neighborhood card shop. Together they bring local dealers and collectors into the same room to share what they collect and meet others in the hobby.</p>
      </div>
      <LazyPhoto className="about-photo" src={organizers} alt="Two people posing in front of The Brooklyn Card Show backdrop" width={640} height={850} />
    </div>
  </section>
}
