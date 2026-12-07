import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { weddingData } from '../data/weddingData';

const AUTO_SLIDE_MS = 2500;

export default function Gallery() {
  const photos = weddingData.gallery;
  const total = photos.length;
  const [activeIndex, setActiveIndex] = useState(2);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [dragOffset, setDragOffset] = useState(0);

  const dragStartX = useRef(null);
  const didDrag = useRef(false);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Continuous smooth auto-slide (pauses only while actively dragging or viewing lightbox)
  useEffect(() => {
    if (isDragging || lightboxIndex !== null) return undefined;

    const timer = setInterval(goNext, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [goNext, isDragging, lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i + 1) % total);
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i - 1 + total) % total);
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, total]);

  const getRelativeOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const getCardStyle = (offset) => {
    const abs = Math.abs(offset);
    const dragShift = dragOffset * 0.3;

    if (offset === 0) {
      return {
        transform: `translate3d(${dragShift}px, 0, 64px) rotateY(${dragShift * 0.05}deg) scale(1.02)`,
        opacity: 1,
        zIndex: 6,
        filter: 'brightness(1.02) saturate(1.05)',
        boxShadow:
          '0 24px 56px rgba(0, 0, 0, 0.76), 0 0 0 1.5px rgba(246, 231, 200, 0.42), 0 0 32px rgba(237, 213, 171, 0.18)'
      };
    }
    if (abs === 1) {
      const sign = offset > 0 ? 1 : -1;
      return {
        transform: `translate3d(calc(${sign * 64}% + ${dragShift * 0.7}px), 4px, -84px) rotateY(${
          -sign * 22
        }deg) scale(0.82)`,
        opacity: 0.68,
        zIndex: 4,
        filter: 'brightness(0.68) contrast(0.96)',
        boxShadow: '0 14px 32px rgba(0, 0, 0, 0.55)'
      };
    }
    const sign = offset > 0 ? 1 : -1;
    return {
      transform: `translate3d(${sign * 112}%, 8px, -180px) rotateY(${-sign * 30}deg) scale(0.66)`,
      opacity: 0,
      zIndex: 1,
      pointerEvents: 'none'
    };
  };

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragStartX.current = e.clientX;
    didDrag.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 8) didDrag.current = true;
    setDragOffset(Math.max(-96, Math.min(96, delta)));
  };

  const finishDrag = (clientX) => {
    if (dragStartX.current === null) return;
    const delta = clientX - dragStartX.current;
    if (delta > 42) goPrev();
    else if (delta < -42) goNext();
    dragStartX.current = null;
    setDragOffset(0);
    setIsDragging(false);
  };

  return (
    <section id="photo-gallery" className="section-block gallery-section" aria-label="Photo Gallery">
      <h2 className="section-heading reveal-section">PHOTO GALLERY</h2>

      <div
        className={`carousel-stage reveal-section ${dragOffset !== 0 ? 'is-dragging' : ''}`}
        onMouseLeave={() => {
          if (dragStartX.current !== null) finishDrag(dragStartX.current);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e.clientX)}
        onPointerCancel={() => {
          dragStartX.current = null;
          setDragOffset(0);
          setIsDragging(false);
        }}
      >
        <button
          type="button"
          className="carousel-nav-btn prev"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Previous photo"
        >
          <ChevronLeft size={18} />
        </button>

        {photos.map((photo, idx) => {
          const offset = getRelativeOffset(idx);
          const isCenter = offset === 0;
          const orientationClass = photo.orientation === 'portrait' ? 'is-portrait' : 'is-landscape';
          return (
            <div
              key={photo.id}
              className={`carousel-card ${orientationClass} ${isCenter ? 'is-center' : ''}`}
              style={getCardStyle(offset)}
              onClick={() => {
                if (didDrag.current) return;
                if (isCenter) setLightboxIndex(idx);
                else setActiveIndex(idx);
              }}
              role="button"
              tabIndex={Math.abs(offset) <= 1 ? 0 : -1}
              aria-label={isCenter ? `Enlarge photo: ${photo.caption}` : `View photo: ${photo.caption}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isCenter) setLightboxIndex(idx);
                  else setActiveIndex(idx);
                }
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                style={{ objectPosition: photo.objectPosition }}
                draggable={false}
                loading="lazy"
              />
              <span className="carousel-card-sheen" aria-hidden="true" />
              {isCenter && <span key={`glint-${activeIndex}`} className="carousel-card-glint" aria-hidden="true" />}
            </div>
          );
        })}

        <button
          type="button"
          className="carousel-nav-btn next"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Next photo"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="carousel-dots reveal-section" role="tablist" aria-label="Gallery slides">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}: ${photo.caption}`}
            aria-selected={idx === activeIndex}
            role="tab"
          >
            {idx === activeIndex && (
              <span key={`fill-${activeIndex}`} className="carousel-dot-fill" aria-hidden="true" />
            )}
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            className="lightbox-arrow prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i - 1 + total) % total);
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <img
              key={photos[lightboxIndex].id}
              src={photos[lightboxIndex].src}
              alt={photos[lightboxIndex].alt}
              className="lightbox-img"
            />
          </div>
          <p className="lightbox-caption">{photos[lightboxIndex].caption}</p>

          <button
            type="button"
            className="lightbox-arrow next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i + 1) % total);
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
