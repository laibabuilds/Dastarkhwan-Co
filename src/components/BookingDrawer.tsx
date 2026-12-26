import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, Minus, Plus, Check } from 'lucide-react';
import { useCart } from '../store/CartContext';
import { ReservationRecord } from '../types';

const ZONES = ['Window View', 'Rooftop Lounge', 'Private Booth', "Chef's Counter"];
const TIME_SLOTS = ['6:00 PM', '7:30 PM', '9:00 PM', '10:15 PM'];
const BOOKING_ADDONS = [
  'Birthday Cake',
  'Table Flowers',
  'Welcome Mocktails',
];

export function BookingDrawer() {
  const {
    isBookingOpen,
    closeBooking,
    bookingDraft,
    updateBookingDraft,
    addReservation,
  } = useCart();

  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  useEffect(() => {
    if (!isBookingOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [closeBooking, isBookingOpen]);

  const toggleAddOn = (label: string) => {
    const exists = bookingDraft.addOns.includes(label);
    updateBookingDraft({
      addOns: exists
        ? bookingDraft.addOns.filter((x) => x !== label)
        : [...bookingDraft.addOns, label],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDraft.date) {
      setError('Please pick a preferred date.');
      return;
    }
    if (bookingDraft.fullName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (bookingDraft.phone.trim().length < 6) {
      setError('Please enter a contact phone number.');
      return;
    }
    if (!bookingDraft.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const saved = addReservation({
      date: bookingDraft.date,
      time: bookingDraft.time,
      guests: bookingDraft.guests,
      zone: bookingDraft.zone,
      tableName: bookingDraft.tableName,
      branch: 'Gulberg III Flagship',
      fullName: bookingDraft.fullName.trim(),
      email: bookingDraft.email.trim(),
      phone: bookingDraft.phone.trim(),
      occasion: bookingDraft.addOns.length ? 'Special Celebration' : 'Dinner Reservation',
      addOns: bookingDraft.addOns,
      requests: bookingDraft.requests.trim(),
    });
    setConfirmed(saved);
  };

  const handleReset = () => {
    setConfirmed(null);
    closeBooking();
  };

  return (
    <AnimatePresence>
      {isBookingOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Table Booking Drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBooking}
            className="fixed inset-0 bg-black/75"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg bg-[#261d19] h-full overflow-y-auto flex flex-col shadow-2xl"
          >
            <div className="sticky top-0 z-20 bg-[#261d19] border-b border-[#c87d4b]/18 px-6 py-5 flex items-center justify-between">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#e0a458]">
                  Gulberg III Reservations
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#f4ede4]">
                  Reserve Your Table
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                aria-label="Close booking drawer"
                className="w-9 h-9 rounded-lg bg-[#1a1412] text-[#d6c5b3] hover:text-[#f4ede4] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 flex-1">
              {confirmed ? (
                <div className="py-10 space-y-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#1d4d3e] text-[#d7efe5] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-[#e0a458]">
                      Reservation Confirmed
                    </p>
                    <h3 className="font-serif text-3xl font-semibold text-[#f4ede4] mt-2">
                      We Await You, {confirmed.fullName}
                    </h3>
                    <p className="text-xs text-[#a49282] mt-2">
                      Saved locally in your browser (preview booking) · Ref: {confirmed.id}
                    </p>
                  </div>

                  <dl className="text-left rounded-xl bg-[#1a1412] p-5 space-y-2.5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-[#a49282]">Date &amp; Time</dt>
                      <dd className="font-mono text-[#f4ede4]">{confirmed.date} · {confirmed.time}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#a49282]">Seating &amp; Table</dt>
                      <dd className="text-[#f4ede4]">{confirmed.zone} ({confirmed.tableName || 'Best Available'})</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#a49282]">Guests</dt>
                      <dd className="font-mono text-[#f4ede4]">{confirmed.guests}</dd>
                    </div>
                    {confirmed.addOns && confirmed.addOns.length > 0 && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#a49282]">Add-ons</dt>
                        <dd className="text-[#e0a458] text-right">{confirmed.addOns.join(', ')}</dd>
                      </div>
                    )}
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full py-3.5 rounded-lg bg-[#c87d4b] text-[#1a1412] hover:bg-[#d98f5c] font-semibold text-sm cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bd-date" className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-1.5">
                        Date
                      </label>
                      <input
                        id="bd-date"
                        type="date"
                        value={bookingDraft.date}
                        onChange={(e) => updateBookingDraft({ date: e.target.value })}
                        className="w-full p-2.5 rounded-lg bg-[#1a1412] border border-[#c87d4b]/20 text-sm text-[#f4ede4]"
                      />
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-1.5">
                        Guests
                      </span>
                      <div className="flex items-center justify-between rounded-lg bg-[#1a1412] border border-[#c87d4b]/20 px-2 py-1.5">
                        <button
                          type="button"
                          onClick={() => updateBookingDraft({ guests: Math.max(1, bookingDraft.guests - 1) })}
                          aria-label="Decrease guests"
                          className="p-1 text-[#d6c5b3] hover:text-[#f4ede4] cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-mono text-sm tabular-nums text-[#f4ede4]">
                          {bookingDraft.guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateBookingDraft({ guests: Math.min(16, bookingDraft.guests + 1) })}
                          aria-label="Increase guests"
                          className="p-1 text-[#d6c5b3] hover:text-[#f4ede4] cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="bd-zone" className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-1.5">
                        Seating Zone
                      </label>
                      <select
                        id="bd-zone"
                        value={bookingDraft.zone}
                        onChange={(e) => updateBookingDraft({ zone: e.target.value })}
                        className="w-full p-2.5 rounded-lg bg-[#1a1412] border border-[#c87d4b]/20 text-sm text-[#f4ede4]"
                      >
                        {ZONES.map((z) => (
                          <option key={z} value={z}>{z}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="bd-table" className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-1.5">
                        Table
                      </label>
                      <input
                        id="bd-table"
                        type="text"
                        value={bookingDraft.tableName}
                        onChange={(e) => updateBookingDraft({ tableName: e.target.value })}
                        placeholder="e.g. Sky R1"
                        className="w-full p-2.5 rounded-lg bg-[#1a1412] border border-[#c87d4b]/20 text-sm text-[#f4ede4]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-2">
                      Time Slot
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => updateBookingDraft({ time: slot })}
                          className={[
                            'py-2 px-2 rounded-lg font-mono text-xs transition-colors cursor-pointer',
                            bookingDraft.time === slot
                              ? 'bg-[#c87d4b] text-[#1a1412] font-semibold'
                              : 'bg-[#1a1412] text-[#d6c5b3] hover:text-[#f4ede4]',
                          ].join(' ')}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-2">
                      Optional Add-Ons
                    </span>
                    <div className="space-y-2">
                      {BOOKING_ADDONS.map((opt) => {
                        const checked = bookingDraft.addOns.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleAddOn(opt)}
                            className={[
                              'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm text-left transition-colors cursor-pointer',
                              checked
                                ? 'bg-[#1a1412] ring-1 ring-[#c87d4b] text-[#f4ede4]'
                                : 'bg-[#1a1412]/70 text-[#d6c5b3] hover:bg-[#1a1412]',
                            ].join(' ')}
                          >
                            <span
                              className={[
                                'w-4 h-4 rounded flex items-center justify-center shrink-0',
                                checked ? 'bg-[#1d4d3e] text-[#d7efe5]' : 'border border-[#a49282]',
                              ].join(' ')}
                            >
                              {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-[#c87d4b]/18">
                    <div>
                      <label htmlFor="bd-name" className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-1">
                        Guest Name *
                      </label>
                      <input
                        id="bd-name"
                        type="text"
                        value={bookingDraft.fullName}
                        onChange={(e) => updateBookingDraft({ fullName: e.target.value })}
                        placeholder="Full name"
                        className="w-full p-2.5 rounded-lg bg-[#1a1412] border border-[#c87d4b]/20 text-sm text-[#f4ede4]"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="bd-phone" className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-1">
                          Phone *
                        </label>
                        <input
                          id="bd-phone"
                          type="tel"
                          value={bookingDraft.phone}
                          onChange={(e) => updateBookingDraft({ phone: e.target.value })}
                          placeholder="+92 300 4512890"
                          className="w-full p-2.5 rounded-lg bg-[#1a1412] border border-[#c87d4b]/20 text-sm text-[#f4ede4]"
                        />
                      </div>
                      <div>
                        <label htmlFor="bd-email" className="block text-[11px] uppercase tracking-[0.14em] text-[#e0a458] mb-1">
                          Email *
                        </label>
                        <input
                          id="bd-email"
                          type="email"
                          value={bookingDraft.email}
                          onChange={(e) => updateBookingDraft({ email: e.target.value })}
                          placeholder="name@domain.com"
                          className="w-full p-2.5 rounded-lg bg-[#1a1412] border border-[#c87d4b]/20 text-sm text-[#f4ede4]"
                        />
                      </div>
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="text-xs rounded-lg text-[#f4ede4] bg-[#a94f39]/35 border border-[#a94f39]/70 px-3.5 py-2.5">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-[#c87d4b] text-[#1a1412] hover:bg-[#d98f5c] transition-colors font-semibold text-sm cursor-pointer"
                  >
                    Confirm Reservation
                  </button>

                  <p className="text-xs text-center text-[#a49282]">
                    Free cancellation up to 2 hours before your reservation.
                  </p>
                </form>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
