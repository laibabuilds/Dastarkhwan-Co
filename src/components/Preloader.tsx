import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const BRAND_LETTERS = 'Dastarkhwan & Co.'.split('');

export function Preloader() {
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem('dastarkhwan_intro_seen');
  });
  const [progress, setProgress] = useState(0);

  const finishIntro = () => {
    try {
      window.sessionStorage.setItem('dastarkhwan_intro_seen', '1');
    } catch {
      // Ignore storage restriction
    }
    setVisible(false);
    window.dispatchEvent(new CustomEvent('dastarkhwan:preloader-done'));
  };

  useEffect(() => {
    if (!visible) return;
    if (prefersReduced) {
      finishIntro();
      return;
    }

    const start = performance.now();
    const duration = 1750; // ~1.75 seconds — crisp and fast
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(finishIntro, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-3%' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-[#1a1412] bg-heritage-warmth flex flex-col items-center justify-center px-6"
          role="status"
          aria-label="Loading Dastarkhwan & Co."
        >
          <button
            type="button"
            onClick={finishIntro}
            className="absolute top-6 right-6 px-3.5 py-1.5 rounded-lg text-xs tracking-[0.14em] uppercase text-[#a49282] bg-[#261d19] hover:text-[#f4ede4] hover:bg-[#2e241f] transition-colors cursor-pointer"
          >
            Skip
          </button>

          <div className="flex flex-col items-center">
            <h1
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-wide text-[#f4ede4] flex flex-wrap justify-center"
              aria-label="Dastarkhwan & Co."
            >
              {BRAND_LETTERS.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.042,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </h1>

            <p className="mt-3 text-xs tracking-[0.22em] uppercase text-[#e0a458]">
              Lahore · Hearth &amp; Hospitality
            </p>

            {/* Thin burnished copper loading line 0% → 100% */}
            <div className="mt-8 w-56 sm:w-72 h-[2px] rounded-full bg-[#2e241f] overflow-hidden relative">
              <div
                className="h-full rounded-full bg-[#c87d4b] transition-[width] duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="mt-3 font-mono text-[11px] text-[#a49282] tabular-nums">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
