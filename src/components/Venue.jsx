import React from 'react';
import { ExternalLink, Navigation } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { CornerFlourishPair } from './decorations/FloralOrnaments';

export default function Venue() {
  const { venue } = weddingData;

  return (
    <section id="wedding-venue" className="section-block venue-section" aria-label="Wedding Venue">
      <CornerFlourishPair />

      <h2 className="section-heading reveal-section">{venue.sectionTitle}</h2>

      <p className="venue-name reveal-section">{venue.name}</p>
      <p className="venue-address reveal-section">
        {venue.addressLine1},
        <br />
        {venue.addressLine2}
      </p>

      <div className="map-card reveal-section">
        <a
          href={venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="map-open-pill"
          aria-label="Open Ashmita Banquet Hall in Google Maps"
        >
          <span>Open in Maps</span>
          <ExternalLink size={13} />
        </a>

        <iframe
          title={`${venue.name} Location Map`}
          src={venue.embedUrl}
          className="map-iframe"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <a
        href={venue.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="directions-link reveal-section"
      >
        <Navigation size={15} />
        <span>Get directions</span>
      </a>
    </section>
  );
}
