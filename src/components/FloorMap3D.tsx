import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Eye, Sun, Sunset, Flame, ArrowRight } from 'lucide-react';
import { FloorTable, FloorZone } from '../types';
import { useCart } from '../store/CartContext';

const FLOOR_ZONES: FloorZone[] = [
  {
    id: 'window-view',
    name: 'Window View',
    tagline: 'Floor-to-ceiling arched glass framing Gulberg’s evening boulevard',
    ambientNote: 'Soft daylight by noon, shimmering tree-lined bokeh after dusk.',
    tables: [
      { id: 'w-1', name: 'Window W1', seats: 2, viewDescription: 'Corner arched window facing MM Alam tree canopy', x: 22, y: 30, shape: 'round', availableSlots: ['6:00 PM', '7:30 PM', '9:00 PM'] },
      { id: 'w-2', name: 'Window W2', seats: 4, viewDescription: 'Center glass bay with warm woven linen setting', x: 50, y: 28, shape: 'rect', availableSlots: ['6:30 PM', '8:00 PM', '9:30 PM'] },
      { id: 'w-3', name: 'Window W3', seats: 2, viewDescription: 'Intimate twilight table beside hammered copper sconce', x: 78, y: 30, shape: 'round', availableSlots: ['6:00 PM', '7:30 PM', '9:15 PM'] },
      { id: 'w-4', name: 'Window W4', seats: 6, viewDescription: 'Spacious family window table with cushioned armchairs', x: 36, y: 68, shape: 'rect', availableSlots: ['7:00 PM', '8:30 PM', '10:00 PM'] },
      { id: 'w-5', name: 'Window W5', seats: 4, viewDescription: 'Elevated edge table beside potted olive tree', x: 68, y: 68, shape: 'round', availableSlots: ['6:15 PM', '7:45 PM', '9:00 PM'] },
    ],
  },
  {
    id: 'rooftop-lounge',
    name: 'Rooftop Lounge',
    tagline: 'Open-air terrace beneath copper pendants & jasmine trellises',
    ambientNote: 'Evening skyline breezes with discreet brass terrace heaters.',
    tables: [
      { id: 'r-1', name: 'Sky R1', seats: 2, viewDescription: 'Prime terrace rail overlooking illuminated arches', x: 20, y: 28, shape: 'round', availableSlots: ['6:00 PM', '7:30 PM', '9:00 PM'] },
      { id: 'r-2', name: 'Sky R2', seats: 4, viewDescription: 'Directly beneath central hammered copper lantern', x: 50, y: 34, shape: 'rect', availableSlots: ['6:30 PM', '8:00 PM', '9:45 PM'] },
      { id: 'r-3', name: 'Sky R3', seats: 2, viewDescription: 'Quiet corner tucked beside flowering motia wall', x: 80, y: 28, shape: 'round', availableSlots: ['7:00 PM', '8:30 PM', '10:00 PM'] },
      { id: 'r-4', name: 'Sky R4', seats: 8, viewDescription: 'Celebration pergola table for family daawats', x: 50, y: 72, shape: 'booth', availableSlots: ['7:30 PM', '9:00 PM'] },
    ],
  },
  {
    id: 'private-booth',
    name: 'Private Booth',
    tagline: 'Deep emerald velvet & walnut alcoves built for quiet conversation',
    ambientNote: 'Acoustic drapery and discreet tabletop brass service bell.',
    tables: [
      { id: 'b-1', name: 'Booth B1', seats: 4, viewDescription: 'Half-moon walnut alcove with warm amber uplights', x: 26, y: 36, shape: 'booth', availableSlots: ['6:00 PM', '7:30 PM', '9:00 PM'] },
      { id: 'b-2', name: 'Booth B2', seats: 6, viewDescription: 'Curtained anniversary suite for unhurried dining', x: 74, y: 36, shape: 'booth', availableSlots: ['6:30 PM', '8:15 PM', '9:45 PM'] },
      { id: 'b-3', name: 'Booth B3', seats: 10, viewDescription: 'Grand Royal Daawat private dining room', x: 50, y: 72, shape: 'rect', availableSlots: ['7:00 PM', '8:30 PM'] },
    ],
  },
  {
    id: 'chefs-counter',
    name: "Chef's Counter",
    tagline: 'Front-row marble seating facing glowing charcoal & copper burners',
    ambientNote: 'Watch karahi tempering, lamb sears, and mocktails poured live.',
    tables: [
      { id: 'c-1', name: 'Counter C1–C2', seats: 2, viewDescription: 'Direct view of hammered copper karahi flames', x: 24, y: 50, shape: 'counter', availableSlots: ['6:00 PM', '7:30 PM', '9:00 PM'] },
      { id: 'c-2', name: 'Counter C3–C4', seats: 2, viewDescription: 'Center spice-roasting & final plating pass', x: 50, y: 50, shape: 'counter', availableSlots: ['6:30 PM', '8:00 PM', '9:30 PM'] },
      { id: 'c-3', name: 'Counter C5–C6', seats: 2, viewDescription: 'Beside Beverage Lab cold brew & botanical bar', x: 76, y: 50, shape: 'counter', availableSlots: ['6:15 PM', '7:45 PM', '9:15 PM'] },
    ],
  },
];

type LightingMood = 'day' | 'sunset' | 'candlelight';

const MOOD_STYLES: Record<LightingMood, {
  label: string;
  floorBg: string;
  glow: string;
  gridColor: string;
  icon: React.ReactNode;
}> = {
  day: {
    label: 'Day',
    floorBg: 'linear-gradient(155deg, #3c312b 0%, #261e1a 100%)',
    glow: 'radial-gradient(circle at 25% 15%, rgba(244, 237, 228, 0.24), transparent 58%)',
    gridColor: 'rgba(244, 237, 228, 0.1)',
    icon: <Sun className="w-3.5 h-3.5" />,
  },
  sunset: {
    label: 'Sunset',
    floorBg: 'linear-gradient(155deg, #42271b 0%, #1e1513 100%)',
    glow: 'radial-gradient(circle at 75% 18%, rgba(224, 164, 88, 0.34), transparent 55%)',
    gridColor: 'rgba(224, 164, 88, 0.14)',
    icon: <Sunset className="w-3.5 h-3.5" />,
  },
  candlelight: {
    label: 'Candlelight',
    floorBg: 'linear-gradient(155deg, #241914 0%, #140f0d 100%)',
    glow: 'radial-gradient(circle at 50% 48%, rgba(200, 125, 75, 0.28), transparent 54%)',
    gridColor: 'rgba(200, 125, 75, 0.12)',
    icon: <Flame className="w-3.5 h-3.5" />,
  },
};

export function FloorMap3D() {
  const { openBooking } = useCart();
  const [zoneId, setZoneId] = useState(FLOOR_ZONES[0].id);
  const [mood, setMood] = useState<LightingMood>('candlelight');
  const activeZone = FLOOR_ZONES.find((z) => z.id === zoneId) ?? FLOOR_ZONES[0];
  const [selectedTableId, setSelectedTableId] = useState(activeZone.tables[0].id);

  const selectedTable: FloorTable =
    activeZone.tables.find((t) => t.id === selectedTableId) ?? activeZone.tables[0];
  const moodStyle = MOOD_STYLES[mood];

  const handleZoneSwitch = (nextZone: FloorZone) => {
    setZoneId(nextZone.id);
    setSelectedTableId(nextZone.tables[0].id);
  };

  const handleSlotClick = (slot: string) => {
    openBooking({
      zone: activeZone.name,
      tableName: selectedTable.name,
      guests: Math.min(selectedTable.seats, 4),
      time: slot,
    });
  };

  return (
    <div className="space-y-6">
      {/* Controls Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#c87d4b]/18">
        <div role="tablist" aria-label="Seating areas" className="flex flex-wrap gap-2">
          {FLOOR_ZONES.map((z) => (
            <button
              key={z.id}
              role="tab"
              type="button"
              aria-selected={zoneId === z.id}
              onClick={() => handleZoneSwitch(z)}
              className={[
                'px-4 py-2 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap',
                zoneId === z.id
                  ? 'bg-[#c87d4b] text-[#1a1412] font-semibold'
                  : 'bg-[#261d19] text-[#d6c5b3] hover:text-[#f4ede4] hover:bg-[#2e241f]',
              ].join(' ')}
            >
              {z.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#a49282] mr-1">Lighting</span>
          {(['day', 'sunset', 'candlelight'] as LightingMood[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMood(m)}
              className={[
                'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap',
                mood === m
                  ? 'bg-[#e0a458] text-[#1a1412] font-semibold'
                  : 'bg-[#261d19] text-[#d6c5b3] hover:text-[#f4ede4] hover:bg-[#2e241f]',
              ].join(' ')}
            >
              {MOOD_STYLES[m].icon}
              <span>{MOOD_STYLES[m].label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main 3D Floor Map + Selected Table Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive 3D-Perspective Room */}
        <div className="lg:col-span-8 perspective-1200 rounded-2xl bg-[#261d19] shadow-[0_18px_46px_-22px_rgba(0,0,0,0.75)] p-5 sm:p-7 flex flex-col justify-between min-h-[400px] sm:min-h-[440px] overflow-hidden relative">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#d6c5b3] mb-3 z-10">
            <span>
              <strong className="text-[#e0a458]">{activeZone.name}</strong> — {activeZone.tagline}
            </span>
            <span className="text-[#a49282]">Select a table</span>
          </div>

          <div
            className="relative flex-1 min-h-[280px] sm:min-h-[320px] rounded-xl transition-all duration-700 overflow-hidden"
            style={{
              background: moodStyle.floorBg,
              transform: 'rotateX(22deg) scale(0.96)',
              transformStyle: 'preserve-3d',
              boxShadow: '0 32px 60px -22px rgba(0,0,0,0.85)',
            }}
          >
            {/* Dynamic lighting wash */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none transition-all duration-700"
              style={{ background: moodStyle.glow }}
            />

            {/* Subtle architectural floor grid */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-65"
              style={{
                backgroundImage: `linear-gradient(to right, ${moodStyle.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${moodStyle.gridColor} 1px, transparent 1px)`,
                backgroundSize: '44px 44px',
              }}
            />

            {/* Architectural zone header */}
            <div className="absolute top-3 inset-x-0 text-center text-[10px] tracking-[0.26em] uppercase text-[#e0a458]/80 pointer-events-none">
              {activeZone.id === 'window-view' && 'Arched Boulevard Glass'}
              {activeZone.id === 'rooftop-lounge' && 'Skyline Terrace Railing'}
              {activeZone.id === 'private-booth' && 'Emerald Velvet Alcoves'}
              {activeZone.id === 'chefs-counter' && 'Copper Hearth & Live Fire'}
            </div>

            {activeZone.id === 'chefs-counter' && (
              <div
                aria-hidden="true"
                className="absolute top-12 left-[10%] right-[10%] h-8 rounded-md bg-[#34241c] flex items-center justify-center text-[10px] tracking-[0.2em] uppercase text-[#e0a458]"
              >
                Open Copper Cooking Pass
              </div>
            )}

            {/* Clickable Tables */}
            {activeZone.tables.map((table) => {
              const isSelected = table.id === selectedTable.id;
              const sizeClasses =
                table.shape === 'booth'
                  ? 'w-28 h-20 sm:w-32 sm:h-20 rounded-xl'
                  : table.shape === 'rect'
                  ? 'w-24 h-16 sm:w-28 sm:h-20 rounded-lg'
                  : table.shape === 'counter'
                  ? 'w-24 h-16 sm:w-28 sm:h-16 rounded-lg'
                  : 'w-20 h-20 sm:w-24 sm:h-24 rounded-full';

              return (
                <motion.button
                  key={table.id}
                  type="button"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedTableId(table.id)}
                  style={{
                    left: `${table.x}%`,
                    top: `${table.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  aria-label={`Select ${table.name}, ${table.seats} seats`}
                  className={[
                    'absolute flex flex-col items-center justify-center transition-colors cursor-pointer px-2 text-center',
                    sizeClasses,
                    isSelected
                      ? 'bg-[#c87d4b] text-[#1a1412] ring-2 ring-[#f4ede4] shadow-[0_0_28px_rgba(224,164,88,0.52)] z-20'
                      : 'bg-[#1a1412]/90 text-[#f4ede4] ring-1 ring-[#c87d4b]/45 hover:ring-[#e0a458] z-10',
                  ].join(' ')}
                >
                  <span className="font-serif text-sm sm:text-base font-semibold leading-tight">
                    {table.name}
                  </span>
                  <span className={['font-mono text-[10px] mt-0.5', isSelected ? 'text-[#1a1412]/85' : 'text-[#e0a458]'].join(' ')}>
                    {table.seats} seats
                  </span>
                </motion.button>
              );
            })}
          </div>

          <p className="text-xs text-[#a49282] mt-3">{activeZone.ambientNote}</p>
        </div>

        {/* Selected Table Info Panel */}
        <div className="lg:col-span-4 rounded-2xl bg-[#261d19] shadow-[0_18px_46px_-22px_rgba(0,0,0,0.75)] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <span className="inline-block px-2.5 py-1 rounded-md bg-[#1d4d3e] text-[#d7efe5] text-[11px] font-medium">
              Available Tonight · {activeZone.name}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#f4ede4]">
              {selectedTable.name}
            </h3>

            <div className="flex items-center gap-4 text-sm text-[#d6c5b3] border-y border-[#c87d4b]/18 py-3">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Users className="w-4 h-4 text-[#e0a458]" />
                {selectedTable.seats} seats
              </span>
              <span className="text-[#a49282]">·</span>
              <span className="capitalize">{selectedTable.shape} layout</span>
            </div>

            <p className="text-sm text-[#d6c5b3] leading-relaxed flex items-start gap-2.5">
              <Eye className="w-4 h-4 text-[#c87d4b] shrink-0 mt-0.5" />
              <span>{selectedTable.viewDescription}</span>
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-xs tracking-[0.12em] uppercase text-[#e0a458]">
              Select a Time Slot
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
              {selectedTable.availableSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => handleSlotClick(slot)}
                  className="py-2.5 px-3 rounded-lg font-mono text-xs bg-[#1a1412] text-[#f4ede4] hover:bg-[#c87d4b] hover:text-[#1a1412] transition-colors cursor-pointer"
                >
                  {slot}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleSlotClick(selectedTable.availableSlots[0])}
              className="w-full py-3.5 px-5 rounded-lg bg-[#c87d4b] text-[#1a1412] hover:bg-[#d98f5c] transition-colors font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Hold {selectedTable.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-[#a49282] text-center">
              Complimentary hold · Free modification up to 2 hours prior
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
