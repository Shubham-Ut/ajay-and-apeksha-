import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Heart } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { OpeningCardCorners, FloatingSparkles } from './decorations/FloralOrnaments';

export default function OpeningScreen({ onOpenStart, onOpen }) {
  const overlayRef = useRef(null);
  const cardRef = useRef(null);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!cardRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 32, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: 'power3.out' }
      );
      gsap.fromTo(
        cardRef.current.querySelectorAll('.opening-stagger'),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.11, delay: 0.22, ease: 'power2.out' }
      );
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  const handleOpenClick = () => {
    if (isClosing) return;
    setIsClosing(true);
    if (onOpenStart) onOpenStart();

    if (!cardRef.current || !overlayRef.current) {
      onOpen();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => onOpen()
    });

    tl.to(cardRef.current, {
      scale: 1.05,
      opacity: 0,
      y: -18,
      duration: 0.55,
      ease: 'power2.in'
    }).to(
      overlayRef.current,
      {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out'
      },
      '-=0.18'
    );
  };

  return (
    <div
      ref={overlayRef}
      className="opening-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
    >
      <FloatingSparkles />

      <div ref={cardRef} className="opening-card">
        <OpeningCardCorners />

        <div className="opening-heart-badge opening-stagger" aria-hidden="true">
          <Heart size={22} fill="currentColor" strokeWidth={1.5} />
        </div>

        <div className="opening-names opening-stagger">
          <h1 className="opening-name">{weddingData.couple.groomFull}</h1>
          <span className="opening-amp" aria-hidden="true">
            &amp;
          </span>
          <h1 className="opening-name">{weddingData.couple.brideFull}</h1>
        </div>

        <div className="opening-emblem opening-stagger" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="22" height="22">
            <path
              d="M16 3l9 4v8c0 6.5-4.1 11.7-9 14-4.9-2.3-9-7.5-9-14V7l9-4z"
              fill="#d4af70"
              fillOpacity="0.22"
              stroke="#d4af70"
              strokeWidth="1.5"
            />
            <path
              d="M16 21.5s-5-3.4-5-6.9c0-2 1.5-3.4 3.2-3.4 1 0 1.6.6 1.8 1.2.2-.6.8-1.2 1.8-1.2 1.7 0 3.2 1.4 3.2 3.4 0 3.5-5 6.9-5 6.9z"
              fill="#edd5ab"
            />
          </svg>
        </div>

        <p className="opening-date opening-stagger">{weddingData.ceremony.displayDateFull}</p>

        <button
          type="button"
          className="opening-btn opening-stagger"
          onClick={handleOpenClick}
          disabled={isClosing}
        >
          {weddingData.ceremony.coverButton}
        </button>
      </div>
    </div>
  );
}
