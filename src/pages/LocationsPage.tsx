import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Car, Phone, ArrowRight } from 'lucide-react';
import { LAHORE_BRANCHES } from '../data/restaurant';
import { SafeImage } from '../components/SafeImage';

export default function LocationsPage() {
  const [activeId, setActiveId] = useState(LAHORE_BRANCHES[0].id);
  const activeBranch = LAHORE_BRANCHES.find((b) => b.id === activeId) ?? LAHORE_BRANCHES[0];

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
            Lahore, Pakistan · Demo Addresses
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
            Four Houses Across the City
          </h1>
          <p className="mt-4 text-base text-[#D7C6AE] max-w-2xl leading-relaxed">
            Gulberg III, Johar Town, DHA Phase 5, and Mall Road. All street addresses and
            telephone lines listed below are fictional demo placeholders.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 space-y-16">
        {/* Interactive stylized editorial map placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#191715] border border-[#D7C6AE]/14 p-6 sm:p-8">
          <div className="lg:col-span-7 relative aspect-[16/10] bg-[#141210] border border-[#D7C6AE]/14 overflow-hidden">
            {/* Stylized Lahore Canal & Boulevard Vector Diagram */}
            <svg
              viewBox="0 0 100 75"
              className="w-full h-full"
              role="img"
              aria-label="Interactive stylized map placeholder showing four Dastarkhwan & Co. Lahore demo branches"
            >
              <rect width="100" height="75" fill="#141210" />
              {/* Subtle city block grid */}
              {Array.from({ length: 9 }).map((_, i) => (
                <line
                  key={`v-${i}`}
                  x1={(i + 1) * 10}
                  y1={0}
                  x2={(i + 1) * 10}
                  y2={75}
                  stroke="#D7C6AE"
                  strokeOpacity="0.06"
                  strokeWidth="0.25"
                />
              ))}
              {Array.from({ length: 7 }).map((_, i) => (
                <line
                  key={`h-${i}`}
                  x1={0}
                  y1={(i + 1) * 10}
                  x2={100}
                  y2={(i + 1) * 10}
                  stroke="#D7C6AE"
                  strokeOpacity="0.06"
                  strokeWidth="0.25"
                />
              ))}
              {/* Canal curve representing Lahore's iconic tree-lined canal */}
              <path
                d="M 18 75 C 28 52, 46 38, 62 24 S 82 10, 96 6"
                fill="none"
                stroke="#A65F36"
                strokeOpacity="0.45"
                strokeWidth="1.4"
              />
              <text x="68" y="18" fill="#8F8476" fontSize="2.4" fontFamily="Plus Jakarta Sans, sans-serif">
                Lahore Canal (Stylized Map Placeholder)
              </text>

              {LAHORE_BRANCHES.map((branch) => {
                const selected = branch.id === activeId;
                return (
                  <g
                    key={branch.id}
                    onClick={() => setActiveId(branch.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={branch.mapCoords.x}
                      cy={branch.mapCoords.y * 0.88}
                      r={selected ? 3.8 : 2.5}
                      fill={selected ? '#C98055' : '#191715'}
                      stroke="#F5EFE5"
                      strokeWidth={selected ? 0.9 : 0.6}
                    />
                    <text
                      x={branch.mapCoords.x + 4}
                      y={branch.mapCoords.y * 0.88 + 0.9}
                      fill={selected ? '#F5EFE5' : '#A69A8A'}
                      fontSize="2.8"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight={selected ? 600 : 400}
                    >
                      {branch.name.replace(' Flagship', '').replace(' Hearth', '').replace(' Pavilion', '').replace(' Heritage House', '')}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="absolute bottom-3 left-3 bg-[#100F0E]/88 border border-[#D7C6AE]/16 px-3 py-1.5 text-[11px] text-[#A69A8A]">
              Stylized Demo Map Placeholder — Select a marker to inspect branch
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#C98055]">
                Selected House · {activeBranch.district}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#F5EFE5] mt-2">
                {activeBranch.name}
              </h2>
              <div className="mt-5 space-y-3 text-sm text-[#D7C6AE]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C98055] shrink-0 mt-0.5" />
                  <span>{activeBranch.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C98055] shrink-0 mt-0.5" />
                  <span>{activeBranch.hours}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Car className="w-4 h-4 text-[#C98055] shrink-0 mt-0.5" />
                  <span>{activeBranch.parking}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#C98055] shrink-0 mt-0.5" />
                  <span className="font-mono">{activeBranch.phone}</span>
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-[#D7C6AE]/14 text-xs text-[#A69A8A]">
                {activeBranch.features.join(' · ')}
              </p>
            </div>
            <Link
              to="/reservations"
              className="inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors"
            >
              <span>Book a Table Here</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* All 4 Branch Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {LAHORE_BRANCHES.map((branch) => (
            <article
              key={branch.id}
              onClick={() => setActiveId(branch.id)}
              className={[
                'border-b pb-8 transition-colors cursor-pointer',
                branch.id === activeId ? 'border-[#C98055]' : 'border-[#D7C6AE]/16',
              ].join(' ')}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#191715]">
                <SafeImage src={branch.image} alt={branch.name} containerClassName="w-full h-full" />
              </div>
              <div className="pt-5">
                <p className="text-xs tracking-[0.16em] uppercase text-[#C98055]">
                  {branch.district}
                </p>
                <h3 className="font-serif text-3xl font-semibold text-[#F5EFE5] mt-1.5">
                  {branch.name}
                </h3>
                <p className="text-sm text-[#D7C6AE] mt-2">{branch.address}</p>
                <p className="text-xs text-[#A69A8A] mt-2">{branch.hours}</p>
                <p className="text-xs text-[#D7C6AE]/80 mt-2">{branch.parking}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
