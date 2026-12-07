import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import OpeningScreen from './components/OpeningScreen';
import Hero from './components/Hero';
import CeremonyInfo from './components/CeremonyInfo';
import Gallery from './components/Gallery';
import WeddingInfo from './components/WeddingInfo';
import Venue from './components/Venue';
import Footer from './components/Footer';
import MusicPlayer from './components/MusicPlayer';
import {
  CanvasCornerFiligree,
  FloatingSparkles
} from './components/decorations/FloralOrnaments';

gsap.registerPlugin(ScrollTrigger);

const AUTO_SCROLL_PX_PER_SEC = 34;

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [autoScrollActive, setAutoScrollActive] = useState(true);
  const mainRef = useRef(null);
  const progressRef = useRef(null);
  const musicRef = useRef(null);

  useEffect(() => {
    if (!isOpened || !mainRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: mainRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25
          }
        });
      }

      gsap.fromTo(
        '.hero-reveal',
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.16,
          ease: 'power3.out'
        }
      );

      gsap.fromTo(
        '.hero-frame-wrapper',
        { scale: 0.88, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.25, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-photo-img',
        { scale: 1.14, opacity: 0.25 },
        { scale: 1.02, opacity: 1, duration: 1.6, ease: 'power2.out' }
      );

      gsap.to('.hero-frame-wrapper', {
        y: -6,
        duration: 3.6,
        delay: 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.to('.hero-photo-img', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-frame-wrapper',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7
        }
      });

      gsap.fromTo(
        '.side-floral-left, .side-floral-right',
        { yPercent: -50, y: 0 },
        {
          yPercent: -50,
          y: -10,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        }
      );

      const parentCards = gsap.utils.toArray('.parent-card');
      if (parentCards.length === 2) {
        gsap.fromTo(
          parentCards[0],
          { opacity: 0, x: -28 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.parents-grid',
              start: 'top 88%',
              once: true
            }
          }
        );
        gsap.fromTo(
          parentCards[1],
          { opacity: 0, x: 28 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.parents-grid',
              start: 'top 88%',
              once: true
            }
          }
        );
      }

      gsap.utils.toArray('.ornate-divider-wrap').forEach((divider) => {
        gsap.fromTo(
          divider,
          { opacity: 0, scaleX: 0.76 },
          {
            opacity: 1,
            scaleX: 1,
            duration: 0.95,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: divider,
              start: 'top 92%',
              once: true
            }
          }
        );
      });

      gsap.utils.toArray('.reveal-section').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 34, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true
            }
          }
        );
      });
    }, mainRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 450);
    const onWindowLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onWindowLoad);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(refreshTimer);
      window.removeEventListener('load', onWindowLoad);
      ctx.revert();
    };
  }, [isOpened]);

  // Slow cinematic auto-scroll after opening the invitation
  useEffect(() => {
    if (!isOpened || !autoScrollActive) return undefined;

    let rafId = null;
    let lastTime = null;
    let exactY = window.scrollY;
    let started = false;

    const startDelay = setTimeout(() => {
      started = true;
      exactY = window.scrollY;
      lastTime = performance.now();

      const step = (now) => {
        if (!started) return;
        const dt = Math.min(0.08, (now - lastTime) / 1000);
        lastTime = now;

        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll <= 0 || exactY >= maxScroll - 2) {
          setAutoScrollActive(false);
          return;
        }

        exactY = Math.min(maxScroll, exactY + AUTO_SCROLL_PX_PER_SEC * dt);
        window.scrollTo(0, exactY);
        rafId = requestAnimationFrame(step);
      };

      rafId = requestAnimationFrame(step);
    }, 1800);

    const pauseOnUserScroll = () => {
      setAutoScrollActive(false);
    };

    const onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
        setAutoScrollActive(false);
      }
    };

    window.addEventListener('wheel', pauseOnUserScroll, { passive: true });
    window.addEventListener('touchstart', pauseOnUserScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      started = false;
      clearTimeout(startDelay);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', pauseOnUserScroll);
      window.removeEventListener('touchstart', pauseOnUserScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpened, autoScrollActive]);

  const handleOpenStart = () => {
    setMusicStarted(true);
    musicRef.current?.startNow();
  };

  return (
    <div className="invitation-page">
      {!isOpened && (
        <OpeningScreen
          onOpenStart={handleOpenStart}
          onOpen={() => setIsOpened(true)}
        />
      )}

      {isOpened && (
        <>
          <div className="scroll-progress-track" aria-hidden="true">
            <div ref={progressRef} className="scroll-progress-bar" />
          </div>
          <FloatingSparkles />
        </>
      )}

      <main
        ref={mainRef}
        className="invitation-canvas"
        aria-hidden={!isOpened}
        style={!isOpened ? { opacity: 0, pointerEvents: 'none', height: '100vh', overflow: 'hidden' } : undefined}
      >
        <CanvasCornerFiligree />
        <Hero />
        <CeremonyInfo />
        <Gallery />
        <WeddingInfo />
        <Venue />
        <Footer />
      </main>

      <MusicPlayer ref={musicRef} shouldShowControls={musicStarted} />
    </div>
  );
}
