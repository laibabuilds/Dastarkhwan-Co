import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Volume2, VolumeX, SunMedium, ArrowRight } from 'lucide-react';
import { AMBIENCE_ZONES } from '../data/restaurant';
import { SafeImage } from '../components/SafeImage';

const LIGHTING_MOODS = [
  {
    id: 'candle',
    label: 'Candlelight Amber',
    note: 'Warm 2200K tabletop glow after 8 PM',
    overlay: 'rgba(166, 95, 54, 0.24)',
    filter: 'brightness(0.86) contrast(1.06) saturate(1.12)',
  },
  {
    id: 'twilight',
    label: 'Lahore Dusk',
    note: 'Deep indigo sky balanced with copper pendants',
    overlay: 'rgba(30, 38, 62, 0.26)',
    filter: 'brightness(0.92) contrast(1.05)',
  },
  {
    id: 'daylight',
    label: 'Heritage Courtyard Day',
    note: 'Natural filtered afternoon sunlight',
    overlay: 'rgba(245, 239, 229, 0.08)',
    filter: 'brightness(1.04) contrast(1.02) saturate(1.04)',
  },
];

const SOUND_PROFILES = [
  { id: 'rubab', label: 'Warm Evening Drone (Acoustic)', freq: 146.83 },
  { id: 'courtyard', label: 'Soft Courtyard Calm', freq: 174.61 },
  { id: 'lounge', label: 'Late-Night Hearth Hum', freq: 110.0 },
];

export default function AmbiencePage() {
  const [zoneId, setZoneId] = useState(AMBIENCE_ZONES[0].id);
  const [moodId, setMoodId] = useState(LIGHTING_MOODS[0].id);
  const [soundId, setSoundId] = useState(SOUND_PROFILES[0].id);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const stopAudio = () => {
    try {
      oscRef.current?.stop();
      oscRef.current?.disconnect();
      audioCtxRef.current?.close();
    } catch {
      // Ignore audio teardown edge cases
    }
    oscRef.current = null;
    gainRef.current = null;
    audioCtxRef.current = null;
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const toggleSound = () => {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      const profile = SOUND_PROFILES.find((p) => p.id === soundId) ?? SOUND_PROFILES[0];

      osc.type = 'sine';
      osc.frequency.value = profile.freq;
      filter.type = 'lowpass';
      filter.frequency.value = 320;
      gain.gain.value = 0.035;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      audioCtxRef.current = ctx;
      oscRef.current = osc;
      gainRef.current = gain;
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    if (oscRef.current && audioCtxRef.current) {
      const profile = SOUND_PROFILES.find((p) => p.id === soundId) ?? SOUND_PROFILES[0];
      oscRef.current.frequency.setTargetAtTime(profile.freq, audioCtxRef.current.currentTime, 0.25);
    }
  }, [soundId]);

  const activeZone = AMBIENCE_ZONES.find((z) => z.id === zoneId) ?? AMBIENCE_ZONES[0];
  const activeMood = LIGHTING_MOODS.find((m) => m.id === moodId) ?? LIGHTING_MOODS[0];

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
            Spaces &amp; Atmosphere
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
            Choose Your Evening Setting
          </h1>
          <p className="mt-4 text-base text-[#D7C6AE] max-w-2xl leading-relaxed">
            Explore our four distinct seating experiences, preview evening lighting
            moods, and sample a calm browser-synthesized ambience tone.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 space-y-12">
        {/* Zone selector tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#D7C6AE]/14 pb-6">
          {AMBIENCE_ZONES.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => setZoneId(zone.id)}
              className={[
                'px-5 py-2.5 text-sm transition-colors cursor-pointer whitespace-nowrap',
                zone.id === zoneId
                  ? 'bg-[#A65F36] text-[#F5EFE5] font-medium'
                  : 'bg-[#191715] text-[#D7C6AE] hover:text-[#F5EFE5] border border-[#D7C6AE]/14',
              ].join(' ')}
            >
              {zone.name}
            </button>
          ))}
        </div>

        {/* Main interactive preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-[#191715]">
            <div
              className="w-full h-full transition-all duration-500"
              style={{ filter: activeMood.filter }}
            >
              <SafeImage
                src={activeZone.image}
                alt={activeZone.name}
                containerClassName="w-full h-full"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 transition-colors duration-500 pointer-events-none"
              style={{ backgroundColor: activeMood.overlay }}
            />
            <div className="absolute bottom-4 left-4 right-4 bg-[#100F0E]/82 border border-[#D7C6AE]/18 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5EFE5]">
              <span>{activeZone.name}</span>
              <span className="text-[#C98055]">{activeMood.label}</span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#C98055]">
                {activeZone.capacity} · {activeZone.subtitle}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE5] mt-2">
                {activeZone.name}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-[#D7C6AE] leading-relaxed">
                {activeZone.description}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#D7C6AE] border-t border-[#D7C6AE]/14 pt-5">
                {activeZone.highlights.map((h) => (
                  <li key={h}>· {h}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[#A69A8A]">Best for: {activeZone.bestFor}</p>
            </div>

            {/* Lighting Mood Controls */}
            <div className="pt-6 border-t border-[#D7C6AE]/14 space-y-3">
              <p className="text-xs tracking-[0.16em] uppercase text-[#C98055] flex items-center gap-2">
                <SunMedium className="w-3.5 h-3.5" />
                <span>Lighting Mood Preview</span>
              </p>
              <div className="grid grid-cols-1 gap-2">
                {LIGHTING_MOODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMoodId(m.id)}
                    className={[
                      'px-4 py-2.5 text-left border transition-colors cursor-pointer flex items-center justify-between gap-3',
                      moodId === m.id
                        ? 'bg-[#191715] border-[#C98055] text-[#F5EFE5]'
                        : 'border-[#D7C6AE]/16 text-[#D7C6AE] hover:border-[#D7C6AE]/40',
                    ].join(' ')}
                  >
                    <span className="text-sm">{m.label}</span>
                    <span className="text-xs text-[#A69A8A] hidden sm:inline">{m.note}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Music Ambience Controls */}
            <div className="pt-6 border-t border-[#D7C6AE]/14 space-y-3">
              <p className="text-xs tracking-[0.16em] uppercase text-[#C98055]">
                Ambient Room Sound (Simulated Audio)
              </p>
              <div className="flex flex-wrap gap-2">
                {SOUND_PROFILES.map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setSoundId(sp.id)}
                    className={[
                      'px-3 py-2 text-xs border transition-colors cursor-pointer',
                      soundId === sp.id
                        ? 'bg-[#F5EFE5] text-[#191715] border-[#F5EFE5] font-medium'
                        : 'border-[#D7C6AE]/20 text-[#D7C6AE] hover:border-[#C98055]',
                    ].join(' ')}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={toggleSound}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#191715] border border-[#C98055] text-[#F5EFE5] hover:bg-[#A65F36] transition-colors cursor-pointer"
              >
                {isPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span>{isPlaying ? 'Mute Ambience Tone' : 'Play Gentle Ambience Tone'}</span>
              </button>
            </div>

            <Link
              to="/reservations"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors"
            >
              <span>Request {activeZone.name}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
