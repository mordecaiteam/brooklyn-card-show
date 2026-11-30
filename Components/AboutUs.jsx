import React from 'react'
import robinson from '../assets/images/about-card-1.webp'
import jordan from '../assets/images/about-card-2.webp'
import brees from '../assets/images/about-card-3.webp'

export default function AboutUs() {
  return <section id="about" className="section patterned" aria-labelledby="about-title">
    <div className="wrap about card-feature">
      <div className="about-copy">
        <h2 id="about-title">About Us</h2>
        <p>The Brooklyn Card Show brings collectors and vendors together in Bay Ridge to buy, sell, and trade sports cards, trading card games, and memorabilia.</p>
        <p>Bring your want list, look through boxes of vintage singles and modern cards, or bring a few cards to trade. You can meet local dealers and talk shop with collectors across the hobby.</p>
      </div>
      <div className="card-spread">
        <img className="spread-left" src={jordan} alt="Michael Jordan Scoring Kings card" loading="lazy" decoding="async" />
        <img className="spread-right" src={brees} alt="Drew Brees rookie card" loading="lazy" decoding="async" />
        <img className="spread-center" src={robinson} alt="Vintage Jackie Robinson Brooklyn Dodgers card" loading="lazy" decoding="async" />
      </div>
    </div>
  </section>
}
