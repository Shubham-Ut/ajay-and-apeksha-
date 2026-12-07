import React from 'react';
import { weddingData } from '../data/weddingData';
import {
  SacredMandalaCrest,
  OrnateBaroqueFrame,
  FloralHorizontalDivider
} from './decorations/FloralOrnaments';

export default function Hero() {
  return (
    <section id="save-the-date" className="section-block hero-section" aria-label="Save the Date">
      <div className="hero-reveal">
        <SacredMandalaCrest size={34} />
        <p className="hero-eyebrow">{weddingData.ceremony.eyebrow}</p>
      </div>

      <div className="hero-frame-wrapper hero-reveal">
        <OrnateBaroqueFrame />
        <div className="hero-photo-viewport">
          <img
            src={weddingData.heroImage.src}
            alt={weddingData.heroImage.alt}
            className="hero-photo-img"
            style={{ objectPosition: weddingData.heroImage.objectPosition }}
            loading="eager"
          />
        </div>
      </div>

      <div className="hero-names-lockup hero-reveal">
        <h1 className="hero-couple-line">
          {weddingData.couple.groomFirst.toUpperCase()} &amp; {weddingData.couple.brideFirst.toUpperCase()}
        </h1>
      </div>

      <div className="reveal-section">
        <FloralHorizontalDivider />
      </div>
    </section>
  );
}
