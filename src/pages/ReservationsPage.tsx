import React, { useState } from 'react';
import { Calendar, CheckCircle2, Minus, Plus, Users } from 'lucide-react';
import { AMBIENCE_ZONES, LAHORE_BRANCHES } from '../data/restaurant';
import { useCart } from '../store/CartContext';
import { ReservationRecord } from '../types';

const TIME_SLOTS = ['13:00', '14:30', '18:30', '19:30', '20:30', '21:30', '22:30'];
const OCCASIONS = ['Casual Dinner', 'Family Daawat', 'Birthday', 'Anniversary', 'Business Hosting'];

export default function ReservationsPage() {
  const { reservations, addReservation } = useCart();

  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('20:30');
  const [guests, setGuests] = useState(4);
  const [branch, setBranch] = useState(LAHORE_BRANCHES[0].name);
  const [zone, setZone] = useState(AMBIENCE_ZONES[0].name);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [requests, setRequests] = useState('');
  const [error, setError] = useState('');
  const [latest, setLatest] = useState<ReservationRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError('Please select a preferred dining date.');
      return;
    }
    if (fullName.trim().length < 2) {
      setError('Please enter the booking name.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid demo email address.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Please enter a contact phone number (demo).');
      return;
    }

    setError('');
    const created = addReservation({
      date,
      time,
      guests,
      zone,
      branch,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      occasion,
      requests: requests.trim(),
    });
    setLatest(created);
  };

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
            Simulated Table Booking
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
            Reserve a Table
          </h1>
          <p className="mt-4 text-base text-[#D7C6AE] max-w-2xl leading-relaxed">
            Hold your preferred Lahore branch, evening slot, and seating zone. All
            confirmations are simulated locally for demonstration and do not create real
            restaurant bookings.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Booking form or confirmation */}
        <div className="lg:col-span-8">
          {latest ? (
            <div className="bg-[#191715] border border-[#C98055]/45 p-8 sm:p-10 space-y-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-9 h-9 text-[#C98055] shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#C98055]">
                    Simulated Reservation Confirmed
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE5] mt-1">
                    We Look Forward to Hosting You, {latest.fullName}
                  </h2>
                  <p className="text-sm text-[#D7C6AE] mt-2">
                    This booking is a frontend demo stored in your browser’s localStorage.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-5 border-y border-[#D7C6AE]/14 py-6 text-sm">
                <div>
                  <dt className="text-xs text-[#A69A8A]">Reference</dt>
                  <dd className="font-mono text-[#F5EFE5] mt-1">{latest.id}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A69A8A]">Date &amp; Time</dt>
                  <dd className="font-mono text-[#F5EFE5] mt-1">
                    {latest.date} · {latest.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A69A8A]">Guests</dt>
                  <dd className="font-mono text-[#F5EFE5] mt-1">{latest.guests} Guests</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A69A8A]">Lahore House</dt>
                  <dd className="text-[#F5EFE5] mt-1">{latest.branch}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A69A8A]">Seating Zone</dt>
                  <dd className="text-[#F5EFE5] mt-1">{latest.zone}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A69A8A]">Occasion</dt>
                  <dd className="text-[#F5EFE5] mt-1">{latest.occasion}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => setLatest(null)}
                className="px-6 py-3 text-sm font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors cursor-pointer"
              >
                Make Another Simulated Booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 bg-[#191715] border border-[#D7C6AE]/14 p-6 sm:p-9">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="res-branch" className="block text-xs tracking-[0.16em] uppercase text-[#C98055] mb-2">
                    Lahore Branch
                  </label>
                  <select
                    id="res-branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                  >
                    {LAHORE_BRANCHES.map((b) => (
                      <option key={b.id} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="res-date" className="block text-xs tracking-[0.16em] uppercase text-[#C98055] mb-2">
                    Preferred Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    min={today}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                  />
                </div>
              </div>

              {/* Guest count & time slots */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                <div className="sm:col-span-4">
                  <span className="block text-xs tracking-[0.16em] uppercase text-[#C98055] mb-2">
                    Party Size
                  </span>
                  <div className="flex items-center justify-between bg-[#100F0E] border border-[#D7C6AE]/20 p-1.5">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      aria-label="Decrease guests"
                      className="p-2 text-[#D7C6AE] hover:text-[#F5EFE5] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="inline-flex items-center gap-2 font-mono text-sm tabular-nums text-[#F5EFE5]">
                      <Users className="w-3.5 h-3.5 text-[#C98055]" />
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(16, g + 1))}
                      aria-label="Increase guests"
                      className="p-2 text-[#D7C6AE] hover:text-[#F5EFE5] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="sm:col-span-8">
                  <span className="block text-xs tracking-[0.16em] uppercase text-[#C98055] mb-2">
                    Evening / Afternoon Slot (PKT)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={[
                          'px-3.5 py-2 font-mono text-xs border transition-colors cursor-pointer tabular-nums',
                          time === slot
                            ? 'bg-[#A65F36] border-[#A65F36] text-[#F5EFE5]'
                            : 'bg-[#100F0E] border-[#D7C6AE]/18 text-[#D7C6AE] hover:border-[#C98055]',
                        ].join(' ')}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Seating zone */}
              <div>
                <span className="block text-xs tracking-[0.16em] uppercase text-[#C98055] mb-2">
                  Seating Zone
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {AMBIENCE_ZONES.map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZone(z.name)}
                      className={[
                        'p-4 border text-left transition-colors cursor-pointer',
                        zone === z.name
                          ? 'bg-[#100F0E] border-[#C98055] text-[#F5EFE5]'
                          : 'border-[#D7C6AE]/16 text-[#D7C6AE] hover:border-[#D7C6AE]/40',
                      ].join(' ')}
                    >
                      <p className="font-serif text-lg">{z.name}</p>
                      <p className="text-xs text-[#A69A8A] mt-0.5">{z.capacity}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#D7C6AE]/14">
                <div>
                  <label htmlFor="res-name" className="block text-xs tracking-[0.14em] uppercase text-[#C98055] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Usman Tariq"
                    className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                  />
                </div>
                <div>
                  <label htmlFor="res-phone" className="block text-xs tracking-[0.14em] uppercase text-[#C98055] mb-2">
                    Phone Number (Demo) *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 321 0000000"
                    className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                  />
                </div>
                <div>
                  <label htmlFor="res-email" className="block text-xs tracking-[0.14em] uppercase text-[#C98055] mb-2">
                    Email (Demo) *
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guest@example.com"
                    className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                  />
                </div>
                <div>
                  <label htmlFor="res-occasion" className="block text-xs tracking-[0.14em] uppercase text-[#C98055] mb-2">
                    Occasion
                  </label>
                  <select
                    id="res-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                  >
                    {OCCASIONS.map((occ) => (
                      <option key={occ} value={occ}>
                        {occ}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="res-requests" className="block text-xs tracking-[0.14em] uppercase text-[#C98055] mb-2">
                  Special Requests (Optional)
                </label>
                <textarea
                  id="res-requests"
                  rows={2}
                  value={requests}
                  onChange={(e) => setRequests(e.target.value)}
                  placeholder="High chair needed, quiet corner, rooftop heater..."
                  className="w-full p-3 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-[#F5EFE5] bg-[#A94F39]/35 border border-[#A94F39] px-4 py-3">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors font-medium text-sm cursor-pointer"
              >
                Confirm Simulated Reservation
              </button>
            </form>
          )}
        </div>

        {/* Right: Recent local bookings */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-[#191715] border border-[#D7C6AE]/14 p-6 space-y-4">
            <h2 className="font-serif text-2xl text-[#F5EFE5] flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#C98055]" strokeWidth={1.6} />
              <span>Your Demo Bookings</span>
            </h2>
            {reservations.length === 0 ? (
              <p className="text-sm text-[#A69A8A]">
                No simulated reservations saved yet. Complete the form to see your
                confirmation appear here.
              </p>
            ) : (
              <ul className="divide-y divide-[#D7C6AE]/12 text-sm">
                {reservations.slice(0, 5).map((r) => (
                  <li key={r.id} className="py-3.5 space-y-1">
                    <div className="flex justify-between">
                      <span className="font-mono text-xs text-[#C98055]">{r.id}</span>
                      <span className="font-mono text-xs text-[#D7C6AE]">
                        {r.date} · {r.time}
                      </span>
                    </div>
                    <p className="text-[#F5EFE5] font-medium">{r.branch}</p>
                    <p className="text-xs text-[#A69A8A]">
                      {r.zone} · {r.guests} guests
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p className="text-xs text-[#A69A8A] leading-relaxed">
            For groups larger than 16 guests, visit our Catering &amp; Events page to
            plan a private daawat or wedding spread.
          </p>
        </aside>
      </div>
    </div>
  );
}
