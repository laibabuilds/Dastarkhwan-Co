import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CATERING_PACKAGES } from '../data/restaurant';
import { formatPKR } from '../utils/format';

const EVENT_TYPES = [
  'Wedding / Nikah / Walima',
  'Family Gathering / Daawat',
  'Corporate Event',
  'Private Dinner',
  'Launch / Milestone',
];

export default function CateringPage() {
  const [selectedPkgId, setSelectedPkgId] = useState(CATERING_PACKAGES[0].id);
  const [guestEstimate, setGuestEstimate] = useState(80);
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedPkg = CATERING_PACKAGES.find((p) => p.id === selectedPkgId) ?? CATERING_PACKAGES[0];
  const estimatedBudget = selectedPkg.pricePerGuest * guestEstimate;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || contact.trim().length < 6) {
      setError('Please enter your name and demo email or phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
            Bespoke Hospitality
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
            Catering &amp; Private Daawats
          </h1>
          <p className="mt-4 text-base text-[#D7C6AE] max-w-2xl leading-relaxed">
            Bring live copper karahi stations, sealed saffron dum degs, smash sliders,
            and brass samovar chai to weddings, corporate gatherings, and private
            celebrations across Lahore.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 space-y-16">
        {/* Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CATERING_PACKAGES.map((pkg) => {
            const active = pkg.id === selectedPkgId;
            return (
              <div
                key={pkg.id}
                className={[
                  'p-7 border flex flex-col transition-colors',
                  active
                    ? 'bg-[#191715] border-[#C98055]'
                    : 'bg-[#141210] border-[#D7C6AE]/16',
                ].join(' ')}
              >
                <p className="text-xs tracking-[0.16em] uppercase text-[#C98055]">
                  {pkg.idealFor}
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#F5EFE5] mt-2">
                  {pkg.name}
                </h2>
                <p className="font-mono text-lg text-[#F5EFE5] mt-3 tabular-nums">
                  {formatPKR(pkg.pricePerGuest)}{' '}
                  <span className="font-sans text-xs text-[#A69A8A]">/ guest (est.)</span>
                </p>
                <p className="text-xs text-[#A69A8A] mt-1">{pkg.guests}</p>
                <p className="text-sm text-[#D7C6AE] mt-4 leading-relaxed">{pkg.description}</p>
                <ul className="mt-5 pt-5 border-t border-[#D7C6AE]/12 space-y-2 text-sm text-[#D7C6AE]">
                  {pkg.includes.map((inc) => (
                    <li key={inc}>· {inc}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedPkgId(pkg.id)}
                    className={[
                      'w-full py-3 text-xs font-medium tracking-wide transition-colors cursor-pointer',
                      active
                        ? 'bg-[#A65F36] text-[#F5EFE5]'
                        : 'bg-[#100F0E] border border-[#D7C6AE]/25 text-[#F5EFE5] hover:border-[#C98055]',
                    ].join(' ')}
                  >
                    {active ? 'Selected for Estimate' : 'Select Package'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Estimator + Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-[#191715] border border-[#D7C6AE]/14 p-7 sm:p-10">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#C98055]">
              Demo Budget Estimator
            </p>
            <h2 className="font-serif text-3xl text-[#F5EFE5]">
              {selectedPkg.name}
            </h2>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="guest-range" className="text-[#D7C6AE]">
                  Estimated Guests
                </label>
                <span className="font-mono text-[#F5EFE5] tabular-nums">
                  {guestEstimate} guests
                </span>
              </div>
              <input
                id="guest-range"
                type="range"
                min={15}
                max={600}
                step={5}
                value={guestEstimate}
                onChange={(e) => setGuestEstimate(Number(e.target.value))}
                className="w-full accent-[#A65F36]"
              />
            </div>

            <div className="border-t border-[#D7C6AE]/14 pt-5">
              <p className="text-xs text-[#A69A8A]">Estimated Package Total (Simulated)</p>
              <p className="font-mono text-3xl font-medium text-[#C98055] mt-1 tabular-nums">
                {formatPKR(estimatedBudget)}
              </p>
              <p className="text-xs text-[#A69A8A] mt-2 leading-relaxed">
                Includes service brigade, chafing brassware, and Lahore city setup.
                Final quote tailored after tasting session.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="py-10 space-y-4 text-center sm:text-left">
                <CheckCircle2 className="w-10 h-10 text-[#C98055]" />
                <h3 className="font-serif text-3xl text-[#F5EFE5]">
                  Simulated Inquiry Received
                </h3>
                <p className="text-sm text-[#D7C6AE] leading-relaxed">
                  Thank you, {name}. Your demo request for a {eventType} ({guestEstimate}{' '}
                  guests · {selectedPkg.name}) has been recorded locally for preview.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-5 py-2.5 text-xs font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] cursor-pointer"
                >
                  Submit Another Demo Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-serif text-2xl text-[#F5EFE5]">
                  Request a Tasting &amp; Proposal
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cat-type" className="block text-xs text-[#C98055] mb-1.5">
                      Event Type
                    </label>
                    <select
                      id="cat-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                    >
                      {EVENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cat-date" className="block text-xs text-[#C98055] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      id="cat-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cat-name" className="block text-xs text-[#C98055] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="cat-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cat-contact" className="block text-xs text-[#C98055] mb-1.5">
                      Email or Phone (Demo) *
                    </label>
                    <input
                      id="cat-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="events@example.com"
                      className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="cat-notes" className="block text-xs text-[#C98055] mb-1.5">
                    Menu Wishes &amp; Venue
                  </label>
                  <textarea
                    id="cat-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Outdoor lawn setup, live paratha counter, dietary needs..."
                    className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                  />
                </div>
                {error && <p className="text-xs text-[#E07C64]">{error}</p>}
                <button
                  type="submit"
                  className="px-7 py-3.5 text-sm font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors cursor-pointer"
                >
                  Send Simulated Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
