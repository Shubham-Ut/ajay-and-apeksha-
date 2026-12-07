import React, { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'save-the-date', label: 'Invite' },
  { id: 'ceremony-info', label: 'Ceremony' },
  { id: 'photo-gallery', label: 'Gallery' },
  { id: 'wedding-info', label: 'Date' },
  { id: 'wedding-venue', label: 'Venue' }
];

export default function Navbar({ isVisible }) {
  const [showNav, setShowNav] = useState(false);
  const [activeId, setActiveId] = useState('save-the-date');

  useEffect(() => {
    if (!isVisible) return;

    const handleScroll = () => {
      setShowNav(window.scrollY > 140);

      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220) {
            setActiveId(NAV_ITEMS[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isVisible]);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!isVisible) return null;

  return (
    <nav className={`quick-nav ${showNav ? 'visible' : ''}`} aria-label="Invitation sections">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => scrollToSection(item.id)}
          className={`quick-nav-link ${activeId === item.id ? 'active' : ''}`}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
