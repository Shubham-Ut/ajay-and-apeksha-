import React, { useId } from 'react';

export function SacredMandalaCrest({ size = 34 }) {
  const uid = useId().replace(/:/g, '');
  const goldId = `smc-${uid}`;

  return (
    <svg
      viewBox="0 0 120 44"
      width={size * 2.4}
      height={size}
      aria-hidden="true"
      style={{ display: 'block', margin: '0 auto 0.5rem', opacity: 0.9 }}
    >
      <defs>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94682b" />
          <stop offset="30%" stopColor="#f5dfb0" />
          <stop offset="50%" stopColor="#fff4d6" />
          <stop offset="70%" stopColor="#f5dfb0" />
          <stop offset="100%" stopColor="#94682b" />
        </linearGradient>
      </defs>
      <path
        d="M12,28 C28,28 36,18 46,18 C52,18 56,22 60,10 C64,22 68,18 74,18 C84,18 92,28 108,28"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M28,31 C40,31 48,25 60,34 C72,25 80,31 92,31"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="1.1"
        strokeOpacity="0.8"
      />
      <path d="M60,12 C64,17 65,22 60,27 C55,22 56,17 60,12 Z" fill={`url(#${goldId})`} />
      <path
        d="M52,21 C55,19 58,21 57,25 C54,25 52,23 52,21 Z M68,21 C65,19 62,21 63,25 C66,25 68,23 68,21 Z"
        fill={`url(#${goldId})`}
        fillOpacity="0.88"
      />
      <circle cx="60" cy="6" r="1.8" fill="#fff2cf" />
      <circle cx="10" cy="28" r="1.6" fill="#d9b26f" />
      <circle cx="110" cy="28" r="1.6" fill="#d9b26f" />
    </svg>
  );
}

export function CanvasCornerFiligree() {
  const uid = useId().replace(/:/g, '');
  const goldId = `ccf-${uid}`;

  const corners = [
    { pos: { top: 14, left: 14 }, transform: 'none' },
    { pos: { top: 14, right: 14 }, transform: 'scaleX(-1)' },
    { pos: { bottom: 14, left: 14 }, transform: 'scaleY(-1)' },
    { pos: { bottom: 14, right: 14 }, transform: 'scale(-1, -1)' }
  ];

  return (
    <>
      {corners.map((corner, idx) => (
        <svg
          key={idx}
          viewBox="0 0 64 64"
          width="46"
          height="46"
          aria-hidden="true"
          style={{
            position: 'absolute',
            ...corner.pos,
            transform: corner.transform,
            pointerEvents: 'none',
            zIndex: 2,
            opacity: 0.65
          }}
        >
          <defs>
            <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff3d2" />
              <stop offset="55%" stopColor="#d9b26f" />
              <stop offset="100%" stopColor="#8b6229" />
            </linearGradient>
          </defs>
          <path d="M4,46 L4,14 C4,8 8,4 14,4 L46,4" fill="none" stroke={`url(#${goldId})`} strokeWidth="1.4" />
          <path
            d="M10,36 C10,20 20,10 36,10 M10,22 C16,22 22,16 22,10"
            fill="none"
            stroke={`url(#${goldId})`}
            strokeWidth="1"
            strokeOpacity="0.85"
          />
          <circle cx="12" cy="12" r="2.3" fill="#fff2cf" />
          <circle cx="48" cy="4" r="1.4" fill="#d9b26f" />
          <circle cx="4" cy="48" r="1.4" fill="#d9b26f" />
        </svg>
      ))}
    </>
  );
}

export function OpeningCardCorners() {
  return (
    <>
      <img
        src="/images/ornaments/floral-corner.png"
        alt=""
        aria-hidden="true"
        className="opening-corner-img top-left"
      />
      <img
        src="/images/ornaments/floral-corner.png"
        alt=""
        aria-hidden="true"
        className="opening-corner-img bottom-right"
      />
    </>
  );
}

export function OrnateBaroqueFrame() {
  return (
    <img
      src="/images/ornaments/baroque-frame.png"
      alt=""
      aria-hidden="true"
      className="baroque-frame-img"
    />
  );
}

export function FloralHorizontalDivider() {
  return (
    <div className="ornate-divider-wrap">
      <img
        src="/images/ornaments/floral-divider.png"
        alt=""
        aria-hidden="true"
        className="floral-divider-img"
      />
    </div>
  );
}

export function SideFloralCluster({ side = 'left' }) {
  const isRight = side === 'right';

  return (
    <img
      src="/images/ornaments/floral-corner.png"
      alt=""
      aria-hidden="true"
      className={isRight ? 'side-floral-right' : 'side-floral-left'}
      style={{
        transform: isRight
          ? 'translateY(-50%) scaleX(-1) rotate(-38deg)'
          : 'translateY(-50%) rotate(-38deg)'
      }}
    />
  );
}

export function CornerFlourishPair() {
  return (
    <div className="corner-pair-wrap" aria-hidden="true">
      <img
        src="/images/ornaments/floral-corner.png"
        alt=""
        className="corner-flourish-img left"
      />
      <img
        src="/images/ornaments/floral-corner.png"
        alt=""
        className="corner-flourish-img right"
      />
    </div>
  );
}

export function LaurelBrackets({ children }) {
  const uid = useId().replace(/:/g, '');
  const goldId = `lb-${uid}`;

  const bracketSvg = (flip) => (
    <svg
      viewBox="0 0 40 90"
      width="30"
      height="72"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <defs>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff0cc" />
          <stop offset="50%" stopColor="#dfb974" />
          <stop offset="100%" stopColor="#94682b" />
        </linearGradient>
      </defs>
      <path
        d="M30,8 C10,24 10,66 30,82"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <ellipse cx="14" cy="24" rx="5" ry="2.6" transform="rotate(-35 14 24)" fill={`url(#${goldId})`} />
      <ellipse cx="10" cy="45" rx="5.5" ry="2.6" fill={`url(#${goldId})`} />
      <ellipse cx="14" cy="66" rx="5" ry="2.6" transform="rotate(35 14 66)" fill={`url(#${goldId})`} />
    </svg>
  );

  return (
    <div className="date-lockup">
      {bracketSvg(false)}
      {children}
      {bracketSvg(true)}
    </div>
  );
}

export function FooterGarland() {
  return (
    <div className="footer-bottom-garland" aria-hidden="true">
      <img
        src="/images/ornaments/floral-divider.png"
        alt=""
        className="footer-garland-img"
      />
    </div>
  );
}

const SPARKLES = [
  { left: '7%', size: 12, duration: '15s', delay: '0s', type: 'petal' },
  { left: '16%', size: 6, duration: '12s', delay: '-4s', type: 'mote' },
  { left: '25%', size: 10, duration: '19s', delay: '-6s', type: 'petal' },
  { left: '36%', size: 14, duration: '17s', delay: '-10s', type: 'petal' },
  { left: '49%', size: 5, duration: '11s', delay: '-2s', type: 'mote' },
  { left: '61%', size: 11, duration: '16s', delay: '-3s', type: 'petal' },
  { left: '72%', size: 7, duration: '13s', delay: '-8s', type: 'mote' },
  { left: '81%', size: 13, duration: '20s', delay: '-11s', type: 'petal' },
  { left: '92%', size: 10, duration: '14s', delay: '-7s', type: 'petal' }
];

export function FloatingSparkles() {
  return (
    <div className="sparkles-layer" aria-hidden="true">
      {SPARKLES.map((item, idx) =>
        item.type === 'mote' ? (
          <span
            key={idx}
            className="sparkle-mote"
            style={{
              left: item.left,
              width: item.size,
              height: item.size,
              animationDuration: item.duration,
              animationDelay: item.delay
            }}
          />
        ) : (
          <svg
            key={idx}
            className="sparkle-petal"
            viewBox="0 0 24 24"
            width={item.size}
            height={item.size}
            style={{
              left: item.left,
              animationDuration: item.duration,
              animationDelay: item.delay
            }}
          >
            <g fill="currentColor">
              <ellipse cx="12" cy="5" rx="2.2" ry="4.5" />
              <ellipse cx="12" cy="19" rx="2.2" ry="4.5" />
              <ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(120 12 12)" />
              <ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(240 12 12)" />
              <ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(300 12 12)" />
              <circle cx="12" cy="12" r="2" fill="#fff5dd" />
            </g>
          </svg>
        )
      )}
    </div>
  );
}
