import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, ArrowRight } from 'lucide-react';
import { LOYALTY_TIERS, WEEKLY_DEALS } from '../data/restaurant';
import { DISHES } from '../data/dishes';
import { useCart } from '../store/CartContext';
import { formatPKR } from '../utils/format';
import { DishCard } from '../components/DishCard';

export default function DealsPage() {
  const { loyaltyPoints, addLoyaltyPoints } = useCart();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [giftAmount, setGiftAmount] = useState(5000);
  const [giftRecipient, setGiftRecipient] = useState('Amina & Bilal');
  const [giftMessage, setGiftMessage] = useState('Warm dinners & saffron chai on us.');

  const combos = DISHES.filter((d) => d.category === 'Curated Deals');
  const currentTier =
    loyaltyPoints >= 5000
      ? 'Dastarkhwan Patron'
      : loyaltyPoints >= 1500
      ? 'Brass Host'
      : 'Copper Member';

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Fallback still gives confirmation UI
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
            Offers &amp; Table Rewards (Demo)
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
            Curated Deals &amp; Loyalty
          </h1>
          <p className="mt-4 text-base text-[#D7C6AE] max-w-2xl leading-relaxed">
            Copy demo promo codes into our ordering checkout, explore value sharing
            combos, track simulated loyalty points, and customize a digital gift card.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 space-y-20">
        {/* Weekly Promo Codes */}
        <section>
          <h2 className="font-serif text-3xl text-[#F5EFE5] mb-8">Weekly Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WEEKLY_DEALS.map((deal) => (
              <div
                key={deal.code}
                className="bg-[#191715] border border-[#D7C6AE]/16 p-7 flex flex-col"
              >
                <p className="font-mono text-xs tracking-[0.16em] text-[#C98055]">
                  {deal.discountText}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#F5EFE5] mt-2">
                  {deal.title}
                </h3>
                <p className="text-sm text-[#D7C6AE] mt-2 leading-relaxed">
                  {deal.description}
                </p>
                <p className="text-xs text-[#A69A8A] mt-3">{deal.schedule}</p>
                <div className="mt-auto pt-6 flex items-center justify-between border-t border-[#D7C6AE]/12">
                  <span className="font-mono text-sm text-[#F5EFE5]">{deal.code}</span>
                  <button
                    type="button"
                    onClick={() => copyCode(deal.code)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors cursor-pointer"
                  >
                    {copiedCode === deal.code ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode === deal.code ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Signature Combos */}
        <section>
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-serif text-3xl text-[#F5EFE5]">Curated Deals</h2>
            <Link
              to="/order"
              className="inline-flex items-center gap-1.5 text-sm text-[#C98055] hover:text-[#F5EFE5]"
            >
              <span>Go to Bag</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {combos.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        </section>

        {/* Loyalty Points Demonstration */}
        <section className="bg-[#191715] border border-[#D7C6AE]/14 p-7 sm:p-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#C98055]">
                Demo Loyalty Profile (Local Storage)
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#F5EFE5] mt-2">
                {currentTier} ·{' '}
                <span className="font-mono text-[#C98055] tabular-nums">
                  {loyaltyPoints.toLocaleString()} pts
                </span>
              </h2>
              <p className="text-sm text-[#D7C6AE] mt-2">
                Earn demo points automatically on simulated checkouts, or add a test
                visit below to see your tier advance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => addLoyaltyPoints(350)}
              className="px-5 py-3 text-xs font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors cursor-pointer whitespace-nowrap"
            >
              Simulate Dinner Visit (+350 pts)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#D7C6AE]/14">
            {LOYALTY_TIERS.map((tier) => {
              const active = tier.name === currentTier;
              return (
                <div
                  key={tier.name}
                  className={active ? 'border-t-2 border-[#C98055] pt-4' : 'border-t border-[#D7C6AE]/18 pt-4'}
                >
                  <p className="font-mono text-xs text-[#A69A8A]">{tier.pointsRequired}</p>
                  <h3 className="font-serif text-2xl text-[#F5EFE5] mt-1">
                    {tier.name}
                    {active && <span className="ml-2 text-xs font-sans text-[#C98055]">Active</span>}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#D7C6AE]">
                    {tier.perks.map((p) => (
                      <li key={p}>· {p}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Digital Gift Card Preview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.18em] uppercase text-[#C98055]">
              Digital Gift Card Preview
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F5EFE5]">
              Share a Warm Evening in Lahore
            </h2>
            <div className="flex flex-wrap gap-2">
              {[2500, 5000, 10000, 15000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setGiftAmount(amt)}
                  className={[
                    'px-4 py-2 font-mono text-xs border transition-colors cursor-pointer tabular-nums',
                    giftAmount === amt
                      ? 'bg-[#A65F36] border-[#A65F36] text-[#F5EFE5]'
                      : 'border-[#D7C6AE]/20 text-[#D7C6AE] hover:border-[#C98055]',
                  ].join(' ')}
                >
                  {formatPKR(amt)}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              <div>
                <label htmlFor="gift-to" className="block text-xs text-[#A69A8A] mb-1">
                  Recipient Name
                </label>
                <input
                  id="gift-to"
                  type="text"
                  value={giftRecipient}
                  onChange={(e) => setGiftRecipient(e.target.value)}
                  className="w-full p-3 bg-[#191715] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                />
              </div>
              <div>
                <label htmlFor="gift-msg" className="block text-xs text-[#A69A8A] mb-1">
                  Personal Note
                </label>
                <input
                  id="gift-msg"
                  type="text"
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  className="w-full p-3 bg-[#191715] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full bg-[#191715] border border-[#C98055]/60 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 85% 20%, rgba(201,128,85,0.6), transparent 55%)',
                }}
              />
              <div className="relative flex items-start justify-between">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE5]">
                    Dastarkhwan &amp; Co.
                  </p>
                  <p className="text-xs text-[#C98055] mt-0.5">Lahore · Gift Invitation (Preview)</p>
                </div>
                <span className="font-mono text-xl sm:text-2xl text-[#F5EFE5] tabular-nums">
                  {formatPKR(giftAmount)}
                </span>
              </div>

              <div className="relative space-y-2">
                <p className="text-xs uppercase tracking-[0.16em] text-[#A69A8A]">
                  Prepared For
                </p>
                <p className="font-serif text-2xl text-[#F5EFE5]">
                  {giftRecipient || 'Your Guest'}
                </p>
                <p className="text-sm italic text-[#D7C6AE]">
                  “{giftMessage || 'Tradition on Every Plate.'}”
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
