import React from 'react';
import { MapPin } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { FooterGarland } from './decorations/FloralOrnaments';

export default function Footer() {
  const { footer, venue } = weddingData;

  return (
    <footer className="invitation-footer" aria-label="Invitation Footer">
      <p className="footer-blessing reveal-section">{footer.closingMessage}</p>

      <div className="footer-location-tag reveal-section">
        <MapPin size={13} />
        <span>{venue.shortLocation}</span>
      </div>

      <p className="footer-signature reveal-section">
        {footer.signature} &bull; {footer.dateLabel}
      </p>

      <FooterGarland />
    </footer>
  );
}
