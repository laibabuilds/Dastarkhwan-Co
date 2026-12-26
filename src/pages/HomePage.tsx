import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  Volume2,
  VolumeX,
  Star,
  MapPin,
  Clock,
  Car,
  Phone,
  Shirt,
  MessageCircle,
  CheckCircle2,
  ChevronDown,
  X,
  Music,
} from 'lucide-react';
import { BRAND_IMAGES } from '../data/images';
import { DISHES, MENU_CATEGORIES, warnDuplicateDishImages } from '../data/dishes';
import { FLAGSHIP_LOCATION } from '../data/restaurant';
import { Dish, MenuCategory } from '../types';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';
import { DishCard } from '../components/DishCard';
import { FloorMap3D } from '../components/FloorMap3D';
import { CinematicShowcase } from '../components/CinematicShowcase';
import { DishPreviewModal } from '../components/DishPreviewModal';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const CONFIGURED_AUDIO_URL = (
  typeof import.meta.env.VITE_AMBIENT_AUDIO_URL === 'string'
    ? import.meta.env.VITE_AMBIENT_AUDIO_URL
    : ''
).trim();

const HAS_AUDIO_URL = CONFIGURED_AUDIO_URL.length > 0;

const AMBIENT_TRACK = {
  title: 'Dilna — Daawat-e-Ishq',
  src: CONFIGURED_AUDIO_URL,
};

const MENU_FILTERS = [
  'All',
  'Deals',
  "Chef's Picks",
  'Halal',
  'Vegan',
  'Spicy',
  'Gluten-Free',
] as const;

const REVIEWS = [
  {
    name: 'Zainab & Omar Malik',
    context: 'Anniversary Dinner · Rooftop Lounge',
    quote:
      'The interactive table picker let us reserve Sky R1 right beside the copper lanterns. Every course—from heirloom chaat to molten saffron cake—felt unforgettable.',
  },
  {
    name: 'Dr. Kamran Haider',
    context: 'Architect · Gulberg III',
    quote:
      'Finally a Lahore fine-dining house that pairs deep heritage flavors with serene architecture. The Charcoal Lamb Chops and Saffron Dum Biryani are unmatched.',
  },
  {
    name: 'Mahnoor Raza',
    context: 'Photographer · DHA Phase 5',
    quote:
      'Obsessed with the Saffron Tikka Tagliatelle and Ruby Pomegranate Mocktail. Warm candlelight, attentive hosts, and zero rushed tables.',
  },
  {
    name: 'Bilal & Sana Sheikh',
    context: 'Family Gathering · Private Booth',
    quote:
      'Booked Booth B2 for my father’s 60th with the Birthday Cake add-on. The Family Sharing Platter arrived piping hot and abundant for six guests.',
  },
];

export default function HomePage() {
  const prefersReduced = usePrefersReducedMotion();

  // Hero 3D Card Entrance Sync (never hidden behind Preloader)
  const [heroCardAnimKey, setHeroCardAnimKey] = useState(0);
  useEffect(() => {
    const replay = () => setHeroCardAnimKey((k) => k + 1);
    window.addEventListener('dastarkhwan:preloader-done', replay);
    return () => window.removeEventListener('dastarkhwan:preloader-done', replay);
  }, []);

  // Hero 3D Mouse Tilt State
  const [heroTilt, setHeroTilt] = useState({ rx: 0, ry: 0 });
  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroTilt({ rx: -ny * 7, ry: nx * 10 });
  };

  // Sound Toggle: "Dilna — Daawat-e-Ishq" (HTML5 <audio> + Web Audio fallback)
  const [soundOn, setSoundOn] = useState(false);
  const [audioNote, setAudioNote] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const chimeTimerRef = useRef<number | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);
  const fallbackAttemptedRef = useRef(false);

  const stopAmbientFallback = () => {
    if (chimeTimerRef.current !== null) {
      window.clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }
    oscNodesRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    });
    oscNodesRef.current = [];
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch {
        // Ignore teardown errors
      }
      audioCtxRef.current = null;
    }
  };

  const stopAllAudio = () => {
    if (audioElRef.current) {
      try {
        audioElRef.current.pause();
      } catch {
        // Ignore pause errors
      }
    }
    stopAmbientFallback();
    setUsingFallback(false);
  };

  const startAmbientFallback = (note: string) => {
    stopAmbientFallback();
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const master = ctx.createGain();
      master.gain.value = 0.032;
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 520;
      master.connect(lowpass);
      lowpass.connect(ctx.destination);

      const freqs = [146.83, 220.0, 293.66];
      const oscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const voiceGain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        voiceGain.gain.value = idx === 0 ? 0.55 : 0.16;
        osc.connect(voiceGain);
        voiceGain.connect(master);
        osc.start();
        return osc;
      });

      const chimeNotes = [587.33, 659.25, 440.0, 523.25];
      let noteIdx = 0;
      const triggerChime = () => {
        try {
          if (ctx.state !== 'running') return;
          const chime = ctx.createOscillator();
          const cGain = ctx.createGain();
          chime.type = 'sine';
          chime.frequency.value = chimeNotes[noteIdx % chimeNotes.length];
          noteIdx += 1;
          const now = ctx.currentTime;
          cGain.gain.setValueAtTime(0.0001, now);
          cGain.gain.exponentialRampToValueAtTime(0.28, now + 0.06);
          cGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
          chime.connect(cGain);
          cGain.connect(master);
          chime.start(now);
          chime.stop(now + 2.5);
        } catch {
          // Safe silence on teardown
        }
      };

      triggerChime();
      chimeTimerRef.current = window.setInterval(triggerChime, 4600);

      audioCtxRef.current = ctx;
      oscNodesRef.current = oscs;
      setUsingFallback(true);
      setSoundOn(true);
      setAudioNote(note);
    } catch {
      setSoundOn(false);
      setUsingFallback(false);
      setAudioNote('Tap again to enable audio');
    }
  };

  useEffect(() => () => stopAllAudio(), []);

  const handleAudioError = () => {
    if (!fallbackAttemptedRef.current && soundOn) {
      fallbackAttemptedRef.current = true;
      startAmbientFallback('Ambient Score (Fallback)');
    }
  };

  const toggleAmbientSound = async () => {
    if (soundOn) {
      stopAllAudio();
      setSoundOn(false);
      setAudioNote(null);
      return;
    }

    fallbackAttemptedRef.current = false;
    const el = audioElRef.current;

    if (AMBIENT_TRACK.src && el && !usingFallback) {
      try {
        el.volume = 0.55;
        await el.play();
        setSoundOn(true);
        setUsingFallback(false);
        setAudioNote(`Now playing · ${AMBIENT_TRACK.title}`);
        return;
      } catch (err) {
        const errorName = (err as { name?: string } | null)?.name;
        if (errorName === 'NotAllowedError') {
          setSoundOn(false);
          setAudioNote('Tap again to enable audio');
          return;
        }
        fallbackAttemptedRef.current = true;
        startAmbientFallback('Ambient Score (Fallback)');
        return;
      }
    }

    startAmbientFallback(HAS_AUDIO_URL ? 'Ambient Score (Fallback)' : 'Ambient Score');
  };

  // Menu Search, Filter Chips, Category Tabs & Collapsible Sections
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<(typeof MENU_FILTERS)[number]>('All');
  const [activeCategory, setActiveCategory] = useState<'All' | MenuCategory>('All');
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    'Curated Deals': true,
    Starters: false,
    Mains: true,
    'Sides & Breads': false,
    Desserts: false,
    'Drinks & Mocktails': false,
  });
  const [previewDish, setPreviewDish] = useState<Dish | null>(null);

  const hasActiveQuery = searchQuery.trim().length > 0 || activeFilter !== 'All';

  const filteredBySearchAndChip = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DISHES.filter((dish) => {
      if (q) {
        const matchText =
          dish.name.toLowerCase().includes(q) ||
          dish.shortDescription.toLowerCase().includes(q) ||
          dish.category.toLowerCase().includes(q) ||
          dish.ingredients.some((i) => i.toLowerCase().includes(q));
        if (!matchText) return false;
      }
      switch (activeFilter) {
        case 'Deals':
          return dish.category === 'Curated Deals' || dish.dietary.includes('Deal');
        case "Chef's Picks":
          return dish.dietary.includes("Chef's Pick");
        case 'Halal':
          return dish.dietary.includes('Halal');
        case 'Vegan':
          return dish.dietary.includes('Vegan');
        case 'Spicy':
          return dish.dietary.includes('Spicy') || dish.spiceLevel >= 2;
        case 'Gluten-Free':
          return dish.dietary.includes('Gluten-Free');
        default:
          return true;
      }
    });
  }, [activeFilter, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: filteredBySearchAndChip.length };
    MENU_CATEGORIES.forEach((cat) => {
      counts[cat] = filteredBySearchAndChip.filter((d) => d.category === cat).length;
    });
    return counts;
  }, [filteredBySearchAndChip]);

  const groupedDishes = useMemo(() => {
    const cats = activeCategory === 'All' ? MENU_CATEGORIES : [activeCategory];
    return cats
      .map((cat) => ({
        category: cat,
        dishes: filteredBySearchAndChip.filter((d) => d.category === cat),
      }))
      .filter((group) => group.dishes.length > 0);
  }, [activeCategory, filteredBySearchAndChip]);

  const totalShown = useMemo(
    () => groupedDishes.reduce((sum, g) => sum + g.dishes.length, 0),
    [groupedDishes]
  );

  // Preload menu card images smoothly in the background so switching tabs is instant
  useEffect(() => {
    const seen = new Set<string>();
    DISHES.forEach((dish) => {
      if (seen.has(dish.image)) return;
      seen.add(dish.image);
      const img = new Image();
      img.decoding = 'async';
      img.src = dish.image;
    });
  }, []);

  // Dev-only duplicate image guard per visible category group
  useEffect(() => {
    groupedDishes.forEach((group) => {
      warnDuplicateDishImages(group.dishes, `HomePage/${group.category}`);
    });
  }, [groupedDishes]);

  const toggleCategoryOpen = (cat: string) => {
    setOpenCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const allExpanded = MENU_CATEGORIES.every((c) => openCategories[c]);
  const handleToggleAllCategories = () => {
    const next = !allExpanded;
    const updated: Record<string, boolean> = {};
    MENU_CATEGORIES.forEach((c) => {
      updated[c] = next;
    });
    setOpenCategories(updated);
  };

  const handleCategoryTabClick = (cat: 'All' | MenuCategory) => {
    setActiveCategory(cat);
    if (cat !== 'All') {
      setOpenCategories((prev) => ({ ...prev, [cat]: true }));
    }
  };

  // Private Events Request Form
  const [evName, setEvName] = useState('');
  const [evEmail, setEvEmail] = useState('');
  const [evDate, setEvDate] = useState('');
  const [evGuests, setEvGuests] = useState('24');
  const [evNotes, setEvNotes] = useState('');
  const [evError, setEvError] = useState('');
  const [evSent, setEvSent] = useState(false);

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = evName.trim();
    const trimmedEmail = evEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const guestCount = Number(evGuests);
    const today = new Date().toISOString().split('T')[0];

    if (trimmedName.length < 2) {
      setEvError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setEvError('Please enter a valid email address so our host team can respond.');
      return;
    }
    if (!evDate || evDate < today) {
      setEvError('Please choose an upcoming event date.');
      return;
    }
    if (!Number.isFinite(guestCount) || guestCount < 8 || guestCount > 300) {
      setEvError('Private events accommodate between 8 and 300 guests.');
      return;
    }
    setEvError('');
    setEvSent(true);
  };

  return (
    <div className="bg-[#1a1412] text-[#f4ede4]">
      {/* 1) HERO SECTION (with GPU mount-animated tasting card) */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setHeroTilt({ rx: 0, ry: 0 })}
        className="relative min-h-[90vh] flex items-center pt-28 pb-16 overflow-hidden bg-[#1a1412]"
      >
        {/* Brightened, balanced rooftop dining-hall backdrop */}
        <div className="absolute inset-0">
          <SafeImage
            src={BRAND_IMAGES.rooftop}
            alt="Twilight candlelit rooftop dining terrace in Gulberg III, Lahore"
            containerClassName="w-full h-full"
            className="brightness-[1.02] contrast-[1.06] saturate-[1.08]"
            loading="eager"
            fetchPriority="high"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(108deg, rgba(26,20,18,0.7) 0%, rgba(26,20,18,0.44) 50%, rgba(26,20,18,0.34) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(26,20,18,1) 0%, rgba(26,20,18,0.08) 44%, rgba(26,20,18,0.34) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-5 min-w-0">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1d4d3e]/90 text-xs text-[#d7efe5] shadow-md">
              <span className="font-medium">Open Now</span>
              <span className="opacity-60">·</span>
              <span>Until 11:30 PM</span>
            </div>

            <h1 className="font-serif text-[clamp(3rem,6vw,5.25rem)] font-semibold leading-[1.03] tracking-[-0.02em] text-[#f4ede4] drop-shadow-[0_4px_22px_rgba(12,8,6,0.65)]">
              Dastarkhwan &amp; Co.
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-[#e0a458] drop-shadow-[0_2px_14px_rgba(12,8,6,0.65)]">
              Tradition on Every Plate. A New Taste of Lahore.
            </p>

            <p className="text-sm sm:text-base text-[#f4ede4]/90 leading-relaxed max-w-xl drop-shadow-[0_2px_10px_rgba(12,8,6,0.6)]">
              A warm walnut-and-copper dining house uniting hammered handi karahis,
              charcoal-seared lamb chops, saffron tagliatelle, and candlelit rooftop
              hospitality at {FLAGSHIP_LOCATION.address}.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#tables-3d"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg text-sm font-semibold bg-[#c87d4b] text-[#140f0d] hover:bg-[#e0a458] transition-colors whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(200,125,75,0.55)]"
              >
                <span>Explore 3D Tables</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg text-sm font-medium bg-[#261d19]/80 text-[#f4ede4] hover:bg-[#261d19] hover:text-[#e0a458] transition-colors whitespace-nowrap shadow-md"
              >
                <span>View Menu</span>
              </a>
            </div>
          </div>

          {/* Right Featured Card: immediate GPU mount entrance + lively 3D float & sheen */}
          <div className="lg:col-span-5 perspective-1200 flex justify-center lg:justify-end min-w-0">
            <div
              key={heroCardAnimKey}
              className="hero-card-enter w-full max-w-[460px] xl:max-w-[480px]"
            >
              <div className="hero-card-float">
                <div
                  className="relative w-full aspect-[4/3] rounded-2xl bg-[#261d19] p-2 shadow-[0_32px_68px_-20px_rgba(200,125,75,0.32),0_20px_40px_-18px_rgba(12,8,6,0.92)] preserve-3d transition-transform duration-200 ease-out overflow-hidden"
                  style={{
                    transform: `rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg)`,
                  }}
                >
                  <SafeImage
                    src={BRAND_IMAGES.heroFeast}
                    alt="Signature Dastarkhwan & Co. candlelit Pakistani table spread with copper handi karahi, seekh kebabs, garlic naan, and biryani"
                    containerClassName="w-full h-full rounded-xl overflow-hidden"
                    loading="eager"
                    fetchPriority="high"
                  />

                  {/* Subtle warm amber light sheen sweep */}
                  <div
                    aria-hidden="true"
                    className="hero-card-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(224,164,88,0.28), transparent)',
                    }}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-xl bg-gradient-to-t from-[#140f0d]/88 via-[#140f0d]/15 to-transparent"
                  />

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#e0a458]">
                        Signature Table
                      </p>
                      <p className="font-serif text-lg sm:text-xl leading-tight text-[#f4ede4] truncate">
                        Chef&apos;s Tasting Menu for Two
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewDish(DISHES[0])}
                      className="px-3.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#e0a458] text-[#140f0d] hover:bg-[#f4ede4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      3D View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Only mount <audio> when an external audio URL is configured */}
        {HAS_AUDIO_URL && (
          <audio
            ref={audioElRef}
            src={AMBIENT_TRACK.src}
            loop
            preload="none"
            aria-label={AMBIENT_TRACK.title}
            onError={handleAudioError}
          />
        )}

        {/* Sound Toggle Control */}
        <div className="absolute bottom-5 right-5 sm:right-8 z-20 flex flex-col items-end gap-1.5">
          {audioNote && (
            <span
              role="status"
              aria-live="polite"
              className="px-2.5 py-1 rounded-md bg-[#140f0d]/88 text-[11px] text-[#d6c5b3] whitespace-nowrap shadow"
            >
              {audioNote}
            </span>
          )}
          <button
            type="button"
            onClick={toggleAmbientSound}
            title={
              !HAS_AUDIO_URL
                ? 'Ambient Score'
                : usingFallback
                  ? `${AMBIENT_TRACK.title} (Ambient Score Fallback)`
                  : `Track: ${AMBIENT_TRACK.title}`
            }
            aria-label={
              soundOn
                ? usingFallback
                  ? 'Pause Ambient Score'
                  : `Pause ${AMBIENT_TRACK.title}`
                : HAS_AUDIO_URL
                  ? `Play ${AMBIENT_TRACK.title}`
                  : 'Play Ambient Score'
            }
            aria-pressed={soundOn}
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#261d19]/92 text-xs text-[#f4ede4] hover:text-[#e0a458] transition-colors cursor-pointer shadow-lg"
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5 text-[#e0a458]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#a49282]" />
            )}
            <span className="whitespace-nowrap">
              {soundOn
                ? usingFallback
                  ? HAS_AUDIO_URL
                    ? 'Ambient Score (Fallback)'
                    : 'Ambient Score'
                  : 'Sound On'
                : 'Sound Off'}
            </span>
            {HAS_AUDIO_URL && !usingFallback && (
              <span className="hidden md:inline-flex items-center gap-1 pl-2 ml-0.5 border-l border-[#e0a458]/20 text-[11px] text-[#d6c5b3] group-hover:text-[#e0a458] whitespace-nowrap">
                <Music className="w-3 h-3" aria-hidden="true" />
                <span>{AMBIENT_TRACK.title}</span>
              </span>
            )}
          </button>
        </div>
      </section>

      {/* 2) INTERACTIVE 3D FLOOR PLAN / TABLE PICKER */}
      <section id="tables-3d" className="scroll-mt-20 py-16 sm:py-20 bg-[#1a1412] bg-heritage-warmth">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal className="mb-9 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#e0a458] mb-2.5">
              Interactive Floor Plan
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#f4ede4] leading-[1.08]">
              Choose Your Exact Table in 3D
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#d6c5b3] leading-relaxed">
              Preview all four dining zones, toggle Day, Sunset, or Candlelight glow,
              and click any available time slot to open the reservation drawer
              pre-filled with your seat.
            </p>
          </Reveal>

          <FloorMap3D />
        </div>
      </section>

      {/* 3) CINEMATIC OPEN-FLAME & CIRCULAR PLATTER SHOWCASE */}
      <CinematicShowcase />

      {/* 4) COMPACT MENU (single sticky bar, tabs, collapsibles) */}
      <section id="menu" className="scroll-mt-20 py-16 sm:py-20 bg-[#140f0d]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#e0a458] mb-2">
                34 Crafted Plates &amp; Experiences
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#f4ede4] leading-[1.08]">
                Curated Deals &amp; Full Menu
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#d6c5b3]">
                Use the saffron <strong className="text-[#e0a458]">3D Preview</strong>{' '}
                badge on signature best-sellers to inspect ingredients and allergens.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/full-menu"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#261d19] text-xs font-medium text-[#e0a458] hover:bg-[#c87d4b] hover:text-[#140f0d] transition-colors whitespace-nowrap"
              >
                <span>Open Full Menu Sheet</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {activeCategory === 'All' && !hasActiveQuery && (
                <button
                  type="button"
                  onClick={handleToggleAllCategories}
                  className="text-xs font-medium text-[#d6c5b3] hover:text-[#e0a458] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {allExpanded ? 'Collapse All' : 'Expand All'}
                </button>
              )}
              <p className="font-mono text-xs tabular-nums text-[#a49282] whitespace-nowrap">
                {totalShown} dishes shown
              </p>
            </div>
          </div>

          {/* SINGLE Sticky Search, Filter Chips & Category Tabs Bar */}
          <div className="sticky top-[72px] z-30 -mx-5 sm:-mx-8 px-5 sm:px-8 bg-[#140f0d]/96 py-3.5 mb-8 space-y-3 shadow-[0_14px_26px_-18px_rgba(0,0,0,0.92)] border-b border-[#e0a458]/10">
            <div className="flex flex-col lg:flex-row lg:items-center gap-3">
              <div className="relative lg:w-72 shrink-0">
                <label htmlFor="home-menu-search" className="sr-only">
                  Search dishes
                </label>
                <Search className="w-4 h-4 text-[#e0a458] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="home-menu-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes or ingredients..."
                  className="w-full h-10 pl-10 pr-8 rounded-lg bg-[#261d19] text-sm text-[#f4ede4] placeholder:text-[#a49282] focus:outline-none focus:ring-2 focus:ring-[#e0a458]/50"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#a49282] hover:text-[#f4ede4] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {MENU_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setActiveFilter(f)}
                    className={[
                      'px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0',
                      activeFilter === f
                        ? 'bg-[#c87d4b] text-[#140f0d] font-semibold'
                        : 'bg-[#261d19] text-[#d6c5b3] hover:text-[#e0a458] hover:bg-[#2e241f]',
                    ].join(' ')}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Compact Category Tab Strip */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1"
            >
              {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
                const count = categoryCounts[cat] ?? 0;
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryTabClick(cat)}
                    className={[
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 border-b-2',
                      isActive
                        ? 'border-[#e0a458] text-[#f4ede4] bg-[#261d19]/70 font-medium'
                        : 'border-transparent text-[#a49282] hover:text-[#f4ede4]',
                    ].join(' ')}
                  >
                    <span>{cat}</span>
                    <span className="font-mono text-[10px] tabular-nums opacity-75">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Empty State */}
          {groupedDishes.length === 0 ? (
            <div className="py-16 text-center rounded-2xl bg-[#261d19] px-6">
              <p className="font-serif text-3xl text-[#f4ede4]">
                No dishes found. Try clearing your filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('All');
                  setActiveCategory('All');
                }}
                className="mt-5 px-6 py-2.5 rounded-lg text-xs font-semibold bg-[#c87d4b] text-[#140f0d] hover:bg-[#e0a458] transition-colors cursor-pointer"
              >
                Show All Dishes
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {groupedDishes.map((group) => {
                const isOpen =
                  activeCategory !== 'All' ||
                  hasActiveQuery ||
                  Boolean(openCategories[group.category]);
                return (
                  <div
                    key={group.category}
                    className="rounded-2xl bg-[#1a1412]/70 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleCategoryOpen(group.category)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#261d19]/55 transition-colors cursor-pointer"
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#f4ede4] truncate">
                          {group.category}
                        </h3>
                        <span className="font-mono text-xs text-[#e0a458] tabular-nums shrink-0">
                          {group.dishes.length} items
                        </span>
                      </div>
                      <ChevronDown
                        className={[
                          'w-5 h-5 text-[#e0a458] shrink-0 transition-transform duration-200',
                          isOpen ? 'rotate-180' : 'rotate-0',
                        ].join(' ')}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-6 pb-6 pt-2">
                        {(() => {
                          const count = group.dishes.length;
                          const useSixColBalanced = count === 5 || count === 10;
                          const gridClass =
                            count === 4
                              ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 items-stretch'
                              : useSixColBalanced
                              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 items-stretch'
                              : count === 1
                              ? 'grid grid-cols-1 max-w-3xl gap-4 sm:gap-5 items-stretch'
                              : count === 2
                              ? 'grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch'
                              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch';

                          return (
                            <div className={gridClass}>
                              {group.dishes.map((dish, idx) => {
                                let spanClass = '';
                                let variant: 'vertical' | 'wide' = 'vertical';

                                if (count === 5) {
                                  if (idx < 2) {
                                    spanClass = 'lg:col-span-3';
                                    variant = 'wide';
                                  } else {
                                    spanClass = 'lg:col-span-2';
                                  }
                                } else if (count === 10) {
                                  if (idx < 2 || idx >= 8) {
                                    spanClass = 'lg:col-span-3';
                                    variant = 'wide';
                                  } else {
                                    spanClass = 'lg:col-span-2';
                                  }
                                } else if (count === 1) {
                                  variant = 'wide';
                                } else if (count === 7 && idx === 6) {
                                  spanClass = 'sm:col-span-2 lg:col-span-3';
                                  variant = 'wide';
                                } else if (count % 3 === 1 && count > 4 && idx === count - 1) {
                                  spanClass = 'sm:col-span-2 lg:col-span-3';
                                  variant = 'wide';
                                } else if (count % 3 === 2 && count > 5 && idx >= count - 2) {
                                  // Balance final 2 cards cleanly with wider feel
                                  spanClass = '';
                                }

                                return (
                                  <div key={dish.id} className={`flex h-full ${spanClass}`}>
                                    <DishCard
                                      dish={dish}
                                      variant={variant}
                                      eagerImage
                                      onOpen3D={(d) => setPreviewDish(d)}
                                    />
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5) FLAGSHIP STORY, REVIEWS & LOCATION (#story / #contact) */}
      <section id="story" className="scroll-mt-20 py-16 sm:py-20 bg-[#1a1412] bg-emerald-warmth">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6 min-w-0">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#261d19] shadow-[0_28px_56px_-22px_rgba(0,0,0,0.85)]">
              <SafeImage
                src={BRAND_IMAGES.garlicNaan}
                alt="Freshly blistered roghni garlic naan and whipped herb butter beside candlelight"
                containerClassName="w-full h-full"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-5 min-w-0">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#e0a458]">
              Behind the Pass · Open Kitchen
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#f4ede4] leading-[1.1]">
              Whole Spices, Live Embers &amp; Quiet Craft
            </h2>
            <p className="text-sm sm:text-base text-[#d6c5b3] leading-relaxed">
              Every morning at 8 AM, Ustad Tariq Mahmood &amp; Chef Ayesha Siddiqui
              open our spice roastery to dry-toast whole cumin, cardamom, and Kashmiri
              chili inside heavy copper pans. Beef and goat are hand-minced fresh—never
              frozen—and our dough rests cool for twelve hours before kissing the
              380°C clay tandoor.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-5 border-t border-[#e0a458]/14">
              <div>
                <p className="font-mono text-2xl sm:text-3xl text-[#e0a458] tabular-nums">1988</p>
                <p className="text-xs text-[#a49282] mt-1">Old Lahore Roots</p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl text-[#e0a458] tabular-nums">12 hr</p>
                <p className="text-xs text-[#a49282] mt-1">Slow Dough Ferment</p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl text-[#e0a458] tabular-nums">18 hr</p>
                <p className="text-xs text-[#a49282] mt-1">Cold Brew Steep</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Flagship Location Card */}
      <section id="contact" className="scroll-mt-20 py-14 sm:py-16 bg-[#140f0d] bg-heritage-warmth">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5 min-w-0">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#e0a458]">
              Visit Us
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#f4ede4] leading-[1.1]">
              {FLAGSHIP_LOCATION.name}
            </h2>
            <div className="space-y-3.5 text-sm text-[#d6c5b3]">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#e0a458] shrink-0 mt-0.5" />
                <span>{FLAGSHIP_LOCATION.address}</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#e0a458] shrink-0 mt-0.5" />
                <span>{FLAGSHIP_LOCATION.hours}</span>
              </p>
              <p className="flex items-start gap-3">
                <Car className="w-4 h-4 text-[#e0a458] shrink-0 mt-0.5" />
                <span>{FLAGSHIP_LOCATION.parking}</span>
              </p>
              <p className="flex items-start gap-3">
                <Shirt className="w-4 h-4 text-[#e0a458] shrink-0 mt-0.5" />
                <span>
                  Dress Code:{' '}
                  <strong className="text-[#f4ede4]">{FLAGSHIP_LOCATION.dressCode}</strong>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#e0a458] shrink-0 mt-0.5" />
                <span className="font-mono">{FLAGSHIP_LOCATION.phone} · Gulberg Host Desk</span>
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <a
                href={FLAGSHIP_LOCATION.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[#c87d4b] text-[#140f0d] hover:bg-[#e0a458] transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={FLAGSHIP_LOCATION.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium bg-[#261d19] text-[#f4ede4] hover:text-[#e0a458] hover:bg-[#2e241f] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#e0a458]" />
                <span>WhatsApp Host</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden bg-[#261d19] shadow-[0_28px_56px_-22px_rgba(0,0,0,0.85)] min-w-0">
            <SafeImage
              src={BRAND_IMAGES.rooftop}
              alt="Evening view of Dastarkhwan & Co. Gulberg III rooftop lounge in Lahore"
              containerClassName="w-full h-full"
            />
          </div>
        </div>

        {/* Compact Guest Voices Strip */}
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-14 mt-14 border-t border-[#e0a458]/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#e0a458] mb-1.5">
                Guest Voices
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#f4ede4]">
                Loved Across Lahore
              </h3>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-[#261d19] px-5 py-3 shadow-md self-start sm:self-auto">
              <span className="font-mono text-2xl font-semibold text-[#e0a458] tabular-nums">
                4.9
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#e0a458]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-[11px] text-[#a49282]">Based on 1,420 guest ratings</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-fr">
            {REVIEWS.map((r) => (
              <article
                key={r.name}
                className="rounded-2xl bg-[#261d19] p-6 flex flex-col h-full shadow-[0_18px_36px_-22px_rgba(0,0,0,0.8)]"
              >
                <div className="flex items-center gap-0.5 text-[#e0a458] mb-3.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="font-serif italic text-[17px] leading-snug text-[#f4ede4]">
                  “{r.quote}”
                </p>
                <div className="mt-auto pt-4 border-t border-[#e0a458]/10 text-xs">
                  <p className="font-semibold text-[#f4ede4]">{r.name}</p>
                  <p className="text-[#a49282] mt-0.5">{r.context}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6) PRIVATE EVENTS & GROUP DINNERS FORM (zero overlap) */}
      <section id="events" className="scroll-mt-20 py-16 sm:py-22 bg-[#1a1412]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 min-w-0 space-y-5">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#e0a458]">
              Private Events &amp; Group Dinners
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#f4ede4] leading-[1.18] tracking-[-0.01em] [text-wrap:normal]">
              Host Birthdays, Office Dinners &amp; Grand Daawats
            </h2>
            <p className="text-sm sm:text-base text-[#d6c5b3] leading-relaxed max-w-md">
              From intimate 12-seat velvet booths to full rooftop buyouts for 120
              guests at our {FLAGSHIP_LOCATION.corridor} flagship, our team crafts
              custom menus, floral tablescapes, and samovar tea bars.
            </p>
            <div className="pt-3 border-t border-[#e0a458]/14 space-y-1.5 text-xs text-[#a49282]">
              <p>{FLAGSHIP_LOCATION.address}</p>
              <p className="font-mono text-[#d6c5b3]">{FLAGSHIP_LOCATION.phone}</p>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 w-full rounded-2xl bg-[#261d19] p-6 sm:p-8 lg:p-9 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.85)]">
            {evSent ? (
              <div className="py-6 space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#d7efe5]" />
                <h3 className="font-serif text-3xl text-[#f4ede4]">
                  Event Inquiry Received
                </h3>
                <p className="text-sm text-[#d6c5b3] leading-relaxed">
                  Thank you, {evName.trim()}. Our Gulberg events host team has noted your{' '}
                  {evDate} gathering for {evGuests} guests and will follow up at{' '}
                  {evEmail.trim()}.
                </p>
                <button
                  type="button"
                  onClick={() => setEvSent(false)}
                  className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#c87d4b] text-[#140f0d] hover:bg-[#e0a458] transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEventSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">
                  <div className="min-w-0">
                    <label
                      htmlFor="ev-name"
                      className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="ev-name"
                      type="text"
                      value={evName}
                      onChange={(e) => setEvName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#1a1412] text-sm text-[#f4ede4] placeholder:text-[#a49282] focus:outline-none focus:ring-2 focus:ring-[#e0a458]/50"
                    />
                  </div>
                  <div className="min-w-0">
                    <label
                      htmlFor="ev-email"
                      className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="ev-email"
                      type="email"
                      value={evEmail}
                      onChange={(e) => setEvEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#1a1412] text-sm text-[#f4ede4] placeholder:text-[#a49282] focus:outline-none focus:ring-2 focus:ring-[#e0a458]/50"
                    />
                  </div>
                  <div className="min-w-0">
                    <label
                      htmlFor="ev-date"
                      className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-2"
                    >
                      Event Date *
                    </label>
                    <input
                      id="ev-date"
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={evDate}
                      onChange={(e) => setEvDate(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg bg-[#1a1412] text-sm text-[#f4ede4] focus:outline-none focus:ring-2 focus:ring-[#e0a458]/50"
                    />
                  </div>
                  <div className="min-w-0">
                    <label
                      htmlFor="ev-guests"
                      className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-2"
                    >
                      Number of Guests
                    </label>
                    <input
                      id="ev-guests"
                      type="number"
                      min={8}
                      max={300}
                      value={evGuests}
                      onChange={(e) => setEvGuests(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg bg-[#1a1412] text-sm text-[#f4ede4] font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#e0a458]/50"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="ev-notes"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-2"
                  >
                    Notes &amp; Wishes
                  </label>
                  <textarea
                    id="ev-notes"
                    rows={3}
                    value={evNotes}
                    onChange={(e) => setEvNotes(e.target.value)}
                    placeholder="Birthday cake, custom tasting menu, seating preferences..."
                    className="w-full p-3.5 rounded-lg bg-[#1a1412] text-sm text-[#f4ede4] placeholder:text-[#a49282] focus:outline-none focus:ring-2 focus:ring-[#e0a458]/50 resize-y"
                  />
                </div>
                {evError && (
                  <p role="alert" className="text-xs text-[#f09b7e]">
                    {evError}
                  </p>
                )}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-lg bg-[#c87d4b] text-[#140f0d] hover:bg-[#e0a458] transition-colors font-semibold text-sm cursor-pointer"
                  >
                    Request Private Event
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3D Dish Preview Modal */}
      <DishPreviewModal dish={previewDish} onClose={() => setPreviewDish(null)} />
    </div>
  );
}
