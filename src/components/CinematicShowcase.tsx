import React, { useEffect, useRef, useState } from 'react';
import { BRAND_IMAGES } from '../data/images';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const CONFIGURED_VIDEO_URL = (
  typeof import.meta.env.VITE_SHOWCASE_VIDEO_URL === 'string'
    ? import.meta.env.VITE_SHOWCASE_VIDEO_URL
    : ''
).trim();

interface ReelScene {
  id: string;
  src: string;
  alt: string;
  durationMs: number;
  kind: 'action' | 'wheel';
}

const REEL_SCENES: ReelScene[] = [
  {
    id: 'chop',
    src: BRAND_IMAGES.showcaseChop,
    alt: 'Chef in black gloves rapidly chopping fresh cilantro, Kashmiri chilies, ginger, and garlic on dark walnut',
    durationMs: 2400,
    kind: 'action',
  },
  {
    id: 'pan-toss',
    src: BRAND_IMAGES.showcasePanToss,
    alt: 'Chef tossing spiced dishes into a roaring hot pan with leaping amber flames and flying oil droplets',
    durationMs: 2600,
    kind: 'action',
  },
  {
    id: 'open-flame',
    src: BRAND_IMAGES.showcaseChefFlame,
    alt: 'Chef searing skewers and lamb chops over glowing charcoal flames with amber rim light',
    durationMs: 2600,
    kind: 'action',
  },
  {
    id: 'plating',
    src: BRAND_IMAGES.showcasePlating,
    alt: 'Rapidly plating hot charred kebabs and ladling bubbling copper-pot curry with real rising steam',
    durationMs: 2400,
    kind: 'action',
  },
  {
    id: 'wheel',
    src: BRAND_IMAGES.showcasePlatterWheel,
    alt: 'Overhead round dining table filled with finished dishes slowly rotating in a circle under warm amber light',
    durationMs: 4200,
    kind: 'wheel',
  },
];

const TOTAL_DURATION_MS = REEL_SCENES.reduce((sum, s) => sum + s.durationMs, 0); // 14,200 ms

export function CinematicShowcase() {
  const prefersReduced = usePrefersReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const useVideo = Boolean(CONFIGURED_VIDEO_URL) && !videoFailed;

  // Preload all 5 cinema frames immediately for zero flicker cuts
  useEffect(() => {
    REEL_SCENES.forEach((scene) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = scene.src;
    });
  }, []);

  // Seamless 14.2-second scene timeline loop
  useEffect(() => {
    if (useVideo || prefersReduced) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) % TOTAL_DURATION_MS;
      setProgressPct((elapsed / TOTAL_DURATION_MS) * 100);

      let acc = 0;
      let nextIdx = 0;
      for (let i = 0; i < REEL_SCENES.length; i += 1) {
        acc += REEL_SCENES[i].durationMs;
        if (elapsed < acc) {
          nextIdx = i;
          break;
        }
      }
      setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced, useVideo]);

  // Subtle live rising embers & soft steam wisps over the cinema frame
  useEffect(() => {
    if (useVideo || prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth || 1280);
    let height = (canvas.height = canvas.offsetHeight || 520);

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth || 1280;
      height = canvas.height = canvas.offsetHeight || 520;
    };
    window.addEventListener('resize', handleResize);

    const embers = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: height * (0.4 + Math.random() * 0.65),
      r: 1 + Math.random() * 2.1,
      vy: 0.45 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.55,
      alpha: 0.25 + Math.random() * 0.65,
      wobble: Math.random() * Math.PI * 2,
    }));

    const steam = Array.from({ length: 10 }, () => ({
      x: width * (0.15 + Math.random() * 0.7),
      y: height * (0.25 + Math.random() * 0.75),
      r: 45 + Math.random() * 70,
      vy: 0.25 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.03 + Math.random() * 0.045,
    }));

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft warm steam clouds
      for (const s of steam) {
        s.y -= s.vy;
        s.x += s.vx;
        if (s.y + s.r < 0) {
          s.y = height + s.r;
          s.x = width * (0.15 + Math.random() * 0.7);
        }
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        grad.addColorStop(0, `rgba(244, 237, 228, ${s.alpha})`);
        grad.addColorStop(1, 'rgba(244, 237, 228, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Warm glowing embers
      for (const e of embers) {
        e.wobble += 0.035;
        e.y -= e.vy;
        e.x += e.vx + Math.sin(e.wobble) * 0.28;
        if (e.y < -10) {
          e.y = height + 8;
          e.x = width * (0.1 + Math.random() * 0.8);
        }
        ctx.fillStyle = `rgba(242, 168, 86, ${e.alpha})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReduced, useVideo]);

  return (
    <section
      id="showcase"
      aria-label="Open fire kitchen and rotating dining table showcase"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#1a1412] via-[#120C0A] to-[#140f0d] py-12 sm:py-16"
    >
      {/* Full-width cinema frame — zero text overlays or logos inside the footage */}
      <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] max-h-[600px] min-h-[260px] overflow-hidden bg-[#120C0A]">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 75% at 50% 50%, #2A120E 0%, #120C0A 78%)',
          }}
        />

        {useVideo ? (
          <video
            src={CONFIGURED_VIDEO_URL}
            poster={BRAND_IMAGES.showcaseChefFlame}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className="relative z-10 w-full h-full object-cover"
          />
        ) : (
          <div className="relative z-10 w-full h-full overflow-hidden">
            {REEL_SCENES.map((scene, idx) => {
              const isActive = idx === activeIdx;
              if (scene.kind === 'wheel') {
                return (
                  <div
                    key={scene.id}
                    aria-hidden={!isActive}
                    className={[
                      'absolute inset-0 flex items-center justify-center overflow-hidden bg-[#120C0A] transition-opacity duration-[1100ms] ease-in-out',
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0',
                    ].join(' ')}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 50%, #2A120E 0%, #120C0A 72%)',
                      }}
                    />
                    <img
                      src={scene.src}
                      alt={scene.alt}
                      loading="eager"
                      decoding="async"
                      className="showcase-wheel-spin relative z-10 h-[142%] sm:h-[132%] w-auto max-w-none aspect-[16/9] object-contain"
                      style={{
                        maskImage:
                          'radial-gradient(circle at 50% 50%, black 42%, transparent 66%)',
                        WebkitMaskImage:
                          'radial-gradient(circle at 50% 50%, black 42%, transparent 66%)',
                      }}
                    />
                  </div>
                );
              }

              return (
                <div
                  key={scene.id}
                  aria-hidden={!isActive}
                  className={[
                    'absolute inset-0 overflow-hidden transition-opacity duration-[700ms] ease-in-out',
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0',
                  ].join(' ')}
                >
                  <img
                    key={`${scene.id}-${isActive ? 'play' : 'idle'}`}
                    src={scene.src}
                    alt={scene.alt}
                    loading="eager"
                    decoding="async"
                    className={[
                      'w-full h-full object-cover object-center',
                      isActive ? 'showcase-zoom-active' : 'scale-105',
                    ].join(' ')}
                  />
                </div>
              );
            })}

            {/* Subtle real rising steam wisps & glowing amber embers */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 w-full h-full"
            />

            {/* Subtle warm amber rim pulse */}
            <div
              aria-hidden="true"
              className="showcase-amber-glow pointer-events-none absolute inset-0 z-20"
              style={{
                background:
                  'radial-gradient(ellipse 65% 48% at 50% 60%, rgba(224,164,88,0.22), transparent 72%)',
              }}
            />
          </div>
        )}

        {/* Seamless dark vignette fades into espresso/walnut theme */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
          style={{
            background:
              'linear-gradient(to bottom, #1a1412 0%, rgba(18,12,10,0) 16%, rgba(18,12,10,0) 84%, #140f0d 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
          style={{
            background:
              'linear-gradient(to right, #120C0A 0%, rgba(18,12,10,0) 12%, rgba(18,12,10,0) 88%, #120C0A 100%)',
          }}
        />

        {/* Delicate 2px bottom playback shimmer line (no text) */}
        {!useVideo && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] z-40 bg-[#261d19]/60"
          >
            <div
              className="h-full bg-gradient-to-r from-[#c87d4b] via-[#e0a458] to-[#f4ede4]/80"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
