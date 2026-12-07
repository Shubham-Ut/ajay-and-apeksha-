import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingData } from '../data/weddingData';

const BHUPALI_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66];

const MusicPlayer = forwardRef(function MusicPlayer({ shouldShowControls }, ref) {
  const mediaRef = useRef(null);
  const customAudioRef = useRef(null);
  const mutedRef = useRef(false);
  const wantPlayRef = useRef(false);
  const seekPendingRef = useRef(true);

  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const noteTimerRef = useRef(null);
  const synthActiveRef = useRef(false);

  const [hasCustomMp3, setHasCustomMp3] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const { clipStart = 3.8, clipEnd = 56.2 } = weddingData.audio;

  // Check if user placed a custom MP3 override at public/audio/wedding-music.mp3
  useEffect(() => {
    let cancelled = false;
    fetch(weddingData.audio.src, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const type = res.headers.get('content-type') || '';
        setHasCustomMp3(res.ok && !type.includes('text/html'));
      })
      .catch(() => {
        if (!cancelled) setHasCustomMp3(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const stopSynth = useCallback(() => {
    if (noteTimerRef.current) {
      clearInterval(noteTimerRef.current);
      noteTimerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
      masterGainRef.current = null;
    }
    synthActiveRef.current = false;
  }, []);

  const startSynth = useCallback((mutedState) => {
    if (synthActiveRef.current) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const master = ctx.createGain();
    master.gain.value = mutedState ? 0 : 0.18;
    master.connect(ctx.destination);

    const createDrone = (freq, level) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.value = level;
      osc.connect(gain);
      gain.connect(master);
      osc.start();
    };
    createDrone(130.81, 0.22);
    createDrone(196.0, 0.14);

    let step = 0;
    const playNote = () => {
      if (!ctxRef.current || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const freq = BHUPALI_NOTES[step % BHUPALI_NOTES.length];
      step += 1;

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1150, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.35, now + 0.45);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 2.35);

      osc.connect(filter);
      filter.connect(env);
      env.connect(master);

      osc.start(now);
      osc.stop(now + 2.45);
    };

    ctxRef.current = ctx;
    masterGainRef.current = master;
    synthActiveRef.current = true;
    playNote();
    noteTimerRef.current = setInterval(playNote, 2050);
  }, []);

  const startPlayback = useCallback(() => {
    wantPlayRef.current = true;

    if (hasCustomMp3 && customAudioRef.current) {
      const audioEl = customAudioRef.current;
      audioEl.muted = mutedRef.current;
      audioEl.volume = 0.88;
      audioEl
        .play()
        .then(() => {
          stopSynth();
          setIsPlaying(true);
        })
        .catch(() => {
          startSynth(mutedRef.current);
          setIsPlaying(true);
        });
      return;
    }

    const mediaEl = mediaRef.current;
    if (mediaEl) {
      mediaEl.muted = mutedRef.current;
      mediaEl.volume = 0.9;
      if (mediaEl.readyState >= 1) {
        if (mediaEl.currentTime < clipStart || mediaEl.currentTime >= clipEnd) {
          mediaEl.currentTime = clipStart;
        }
        seekPendingRef.current = false;
      } else {
        seekPendingRef.current = true;
      }

      const playPromise = mediaEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            stopSynth();
            setIsPlaying(true);
          })
          .catch(() => {
            startSynth(mutedRef.current);
            setIsPlaying(true);
          });
      } else {
        setIsPlaying(true);
      }
      return;
    }

    startSynth(mutedRef.current);
    setIsPlaying(true);
  }, [clipEnd, clipStart, hasCustomMp3, startSynth, stopSynth]);

  const pausePlayback = useCallback(() => {
    wantPlayRef.current = false;
    if (customAudioRef.current && !customAudioRef.current.paused) {
      customAudioRef.current.pause();
    }
    if (mediaRef.current && !mediaRef.current.paused) {
      mediaRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  }, [stopSynth]);

  useImperativeHandle(
    ref,
    () => ({
      startNow: () => {
        startPlayback();
      }
    }),
    [startPlayback]
  );

  useEffect(() => {
    return () => {
      stopSynth();
    };
  }, [stopSynth]);

  const handleLoadedMetadata = () => {
    const mediaEl = mediaRef.current;
    if (!mediaEl) return;
    if (seekPendingRef.current || mediaEl.currentTime < clipStart) {
      mediaEl.currentTime = clipStart;
      seekPendingRef.current = false;
    }
  };

  const handlePlay = () => {
    const mediaEl = mediaRef.current;
    if (!mediaEl) return;
    if (mediaEl.currentTime < clipStart || mediaEl.currentTime >= clipEnd) {
      try {
        mediaEl.currentTime = clipStart;
      } catch {
        // Seek will occur on loadedmetadata
      }
    }
  };

  const handleTimeUpdate = () => {
    const mediaEl = mediaRef.current;
    if (!mediaEl) return;
    if (mediaEl.currentTime >= clipEnd) {
      mediaEl.currentTime = clipStart;
      if (wantPlayRef.current && mediaEl.paused) {
        mediaEl.play().catch(() => {});
      }
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    mutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    if (mediaRef.current) {
      mediaRef.current.muted = nextMuted;
    }
    if (customAudioRef.current) {
      customAudioRef.current.muted = nextMuted;
    }
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        nextMuted ? 0 : 0.18,
        ctxRef.current.currentTime,
        0.08
      );
    }
  };

  return (
    <>
      {/* Local audio track from uploaded wedding video (clean instrumental segment 3.8s - 56.2s) */}
      <video
        ref={mediaRef}
        src={`${weddingData.audio.fallbackMediaSrc}#t=${clipStart},${clipEnd}`}
        preload="auto"
        playsInline
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={handlePlay}
        onTimeUpdate={handleTimeUpdate}
        onError={() => {
          if (wantPlayRef.current) {
            startSynth(mutedRef.current);
            setIsPlaying(true);
          }
        }}
        aria-hidden="true"
        style={{
          position: 'fixed',
          width: 2,
          height: 2,
          bottom: -20,
          right: -20,
          opacity: 0.001,
          pointerEvents: 'none'
        }}
      />

      {hasCustomMp3 && (
        <audio ref={customAudioRef} src={weddingData.audio.src} loop preload="auto" />
      )}

      {shouldShowControls && (
        <div
          style={{
            position: 'fixed',
            right: 18,
            bottom: 20,
            zIndex: 45,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            title={isMuted ? 'Unmute music' : 'Mute music'}
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'rgba(38, 3, 5, 0.88)',
              border: '1px solid rgba(237, 213, 171, 0.38)',
              color: '#f6e7c8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(0, 0, 0, 0.45)'
            }}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <button
            type="button"
            className="music-fab"
            style={{ position: 'static' }}
            onClick={togglePlay}
            aria-label={
              isPlaying
                ? `Pause ${weddingData.audio.title}`
                : `Play ${weddingData.audio.title}`
            }
            title={weddingData.audio.title}
          >
            <span className={`music-eq ${isPlaying && !isMuted ? 'is-playing' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      )}
    </>
  );
});

export default MusicPlayer;
