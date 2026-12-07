import React from 'react';
import { weddingData } from '../data/weddingData';
import { SideFloralCluster, FloralHorizontalDivider } from './decorations/FloralOrnaments';

export default function CeremonyInfo() {
  const { parents, ceremony, couple } = weddingData;

  return (
    <section id="ceremony-info" className="section-block ceremony-section" aria-label="Ceremony Info">
      <SideFloralCluster side="left" />
      <SideFloralCluster side="right" />

      <h2 className="section-heading reveal-section">{ceremony.sectionTitle}</h2>

      <div className="parents-grid reveal-section">
        <div className="parent-card">
          <span className="parent-prefix">{parents.groom.prefix}</span>
          <span className="parent-name">{parents.groom.father}</span>
          <span className="parent-name">{parents.groom.mother}</span>
        </div>

        <div className="parents-divider-arrow" aria-hidden="true">
          <svg viewBox="0 0 18 76" width="14" height="76">
            <line x1="9" y1="6" x2="9" y2="70" stroke="currentColor" strokeWidth="1.2" />
            <polyline points="4,11 9,5 14,11" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <polyline points="4,65 9,71 14,65" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>

        <div className="parent-card">
          <span className="parent-prefix">{parents.bride.prefix}</span>
          <span className="parent-name">{parents.bride.father}</span>
          <span className="parent-name">{parents.bride.mother}</span>
        </div>
      </div>

      <div className="announcement-copy reveal-section">
        <p>{ceremony.announcementTop}</p>
        <p>{ceremony.announcementBottom}</p>
      </div>

      <div className="couple-roles-block reveal-section">
        <p className="role-person-name">{couple.groomFull}</p>
        <p className="role-label">{ceremony.groomRole}</p>

        <span className="role-ampersand" aria-hidden="true">
          &amp;
        </span>

        <p className="role-person-name">{couple.brideFull}</p>
        <p className="role-label">{ceremony.brideRole}</p>
      </div>

      <div className="reveal-section" style={{ marginTop: '1.6rem' }}>
        <FloralHorizontalDivider />
      </div>
    </section>
  );
}
