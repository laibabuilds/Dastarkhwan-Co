import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Printer, Flame, Sparkles, UtensilsCrossed, Coffee, IceCream, ArrowLeft } from 'lucide-react';
import { DISHES } from '../data/dishes';
import { FLAGSHIP_LOCATION } from '../data/restaurant';
import { Dish } from '../types';
import { formatPKR } from '../utils/format';
import { useCart } from '../store/CartContext';

interface SheetSection {
  id: 'desi' | 'fast-food' | 'sweets' | 'drinks';
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: Dish[];
}

// Fast-food & modern grill items pulled straight from our real menu catalog
const FAST_FOOD_IDS = new Set([
  'main-5',    // Old Lahore Copper Smash
  'starter-4', // Truffle Masala Crinkle Fries
  'main-4',    // Saffron Tikka Tagliatelle
  'main-10',   // Wild Mushroom & Saffron Tagliatelle
  'starter-5', // Blistered Garlic Baby Potatoes
  'deal-4',    // Weekday Lunch Express
]);

// Sharing platters / celebrations placed under Desi or Fast Food cleanly
const DEAL_DESI_IDS = new Set(['deal-1', 'deal-2', 'deal-3']);
const DEAL_SWEET_IDS = new Set(['deal-5']);

export default function FullMenuSheetPage() {
  const { addToCart } = useCart();
  const [activeJump, setActiveJump] = useState<string>('all');

  const sections: SheetSection[] = useMemo(() => {
    const desiItems = DISHES.filter(
      (d) =>
        DEAL_DESI_IDS.has(d.id) ||
        (!FAST_FOOD_IDS.has(d.id) &&
          !DEAL_SWEET_IDS.has(d.id) &&
          (d.category === 'Mains' || d.category === 'Starters' || d.category === 'Sides & Breads'))
    );

    const fastFoodItems = DISHES.filter((d) => FAST_FOOD_IDS.has(d.id));

    const sweetItems = DISHES.filter(
      (d) => d.category === 'Desserts' || DEAL_SWEET_IDS.has(d.id)
    );

    const drinkItems = DISHES.filter((d) => d.category === 'Drinks & Mocktails');

    return [
      {
        id: 'desi',
        title: 'Desi Food',
        subtitle: 'Copper Handis, Live Charcoal Grill, Royal Biryani & Tandoor Breads',
        icon: <Flame className="w-4 h-4 text-[#e0a458]" />,
        items: desiItems,
      },
      {
        id: 'fast-food',
        title: 'Fast Food',
        subtitle: 'Smash Burgers, Crispy Masala Fries, Wood-Fired Sides & House Pasta',
        icon: <UtensilsCrossed className="w-4 h-4 text-[#e0a458]" />,
        items: fastFoodItems,
      },
      {
        id: 'sweets',
        title: 'Sweets',
        subtitle: 'Warm Molten Cakes, Saffron Kulfi, Crisp Tartlets & Celebration Desserts',
        icon: <IceCream className="w-4 h-4 text-[#e0a458]" />,
        items: sweetItems,
      },
      {
        id: 'drinks',
        title: 'Drinks',
        subtitle: 'Samovar Kashmiri Chai, 18-Hour Cold Brews, Mocktails & Botanical Spritzes',
        icon: <Coffee className="w-4 h-4 text-[#e0a458]" />,
        items: drinkItems,
      },
    ];
  }, []);

  const visibleSections =
    activeJump === 'all' ? sections : sections.filter((s) => s.id === activeJump);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#120c0a] py-12 sm:py-16 px-4 sm:px-8">
      {/* Dynamic Ambient Restaurant Lighting Layer */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden no-print">
        <div
          className="menu-light-orb-a absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full blur-[95px]"
          style={{
            background:
              'radial-gradient(circle, rgba(224,164,88,0.22) 0%, rgba(200,125,75,0.08) 50%, transparent 75%)',
          }}
        />
        <div
          className="menu-light-orb-b absolute -bottom-28 -right-24 w-[560px] h-[560px] rounded-full blur-[105px]"
          style={{
            background:
              'radial-gradient(circle, rgba(169,79,57,0.24) 0%, rgba(200,125,75,0.08) 48%, transparent 75%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(224,164,88,0.12), transparent 70%)',
          }}
        />
      </div>

      {/* Top Action Bar */}
      <div className="relative z-10 max-w-[1080px] mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 no-print">
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-xs text-[#d6c5b3] hover:text-[#e0a458] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Photo Menu</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#261d19] text-xs font-medium text-[#f4ede4] hover:text-[#e0a458] hover:bg-[#2e241f] transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#e0a458]" />
            <span>Print Menu Sheet</span>
          </button>
        </div>
      </div>

      {/* Ornate Printed Restaurant Menu Folio */}
      <article className="print-sheet menu-border-glow relative z-10 max-w-[1080px] mx-auto rounded-2xl bg-[#1a1412]/94 border border-[#e0a458]/30 overflow-hidden">
        {/* Drifting Warm Gold Sheen Across the Folio */}
        <div
          aria-hidden="true"
          className="menu-folio-sheen pointer-events-none absolute -top-1/2 -left-1/2 w-[120%] h-[65%] no-print"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(224,164,88,0.14) 50%, transparent 100%)',
          }}
        />

        {/* Inner Double-Line Hairline Border */}
        <div className="relative m-3 sm:m-5 rounded-xl border border-[#e0a458]/16 px-5 sm:px-10 md:px-14 py-10 sm:py-14">
          {/* Folio Header */}
          <header className="text-center pb-8 sm:pb-10 border-b border-[#e0a458]/22">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#e0a458] mb-3">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>House Menu Folio · All Prices in PKR</span>
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl font-semibold tracking-tight text-[#f4ede4]">
              Dastarkhwan &amp; Co.
            </h1>

            <p className="font-serif italic text-lg sm:text-xl text-[#e0a458] mt-2">
              Desi Food · Fast Food · Sweets · Drinks
            </p>

            <p className="mt-3 text-xs sm:text-sm text-[#a49282]">
              {FLAGSHIP_LOCATION.address} · {FLAGSHIP_LOCATION.phone}
            </p>

            {/* Quick Section Filter Pills */}
            <nav
              aria-label="Filter menu sheet sections"
              className="mt-7 flex flex-wrap justify-center gap-2 no-print"
            >
              {[
                { id: 'all', label: 'All Sections' },
                { id: 'desi', label: 'Desi Food' },
                { id: 'fast-food', label: 'Fast Food' },
                { id: 'sweets', label: 'Sweets' },
                { id: 'drinks', label: 'Drinks' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveJump(tab.id)}
                  className={[
                    'px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                    activeJump === tab.id
                      ? 'bg-[#c87d4b] text-[#140f0d] font-semibold shadow-md'
                      : 'bg-[#261d19] text-[#d6c5b3] hover:text-[#e0a458] hover:bg-[#2e241f]',
                  ].join(' ')}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </header>

          {/* All Four Menu Sections Listed Together With Prices */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-12">
            {visibleSections.map((section) => (
              <section
                key={section.id}
                id={`sheet-${section.id}`}
                className={
                  section.id === 'desi' && activeJump === 'all'
                    ? 'lg:col-span-2'
                    : ''
                }
              >
                <div className="flex items-start justify-between gap-4 pb-3 mb-5 border-b border-[#e0a458]/26">
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#f4ede4] flex items-center gap-2.5">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#261d19] shrink-0">
                        {section.icon}
                      </span>
                      <span>{section.title}</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#a49282] mt-1">
                      {section.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#e0a458] tabular-nums shrink-0 pt-2">
                    {section.items.length} items
                  </span>
                </div>

                {/* Printed Menu Rows with Dotted Leaders & Row Spotlight */}
                <ul
                  className={
                    section.id === 'desi' && activeJump === 'all'
                      ? 'grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1'
                      : 'space-y-1'
                  }
                >
                  {section.items.map((dish) => (
                    <li
                      key={dish.id}
                      className="group relative rounded-lg px-2.5 py-2.5 -mx-2.5 transition-all duration-300 hover:bg-gradient-to-r hover:from-[#e0a458]/10 hover:via-[#c87d4b]/6 hover:to-transparent"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <Link
                          to={`/menu/${dish.slug}`}
                          className="font-serif text-lg sm:text-[1.22rem] font-semibold text-[#f4ede4] group-hover:text-[#e0a458] transition-colors leading-tight shrink-0 max-w-[66%] sm:max-w-none"
                        >
                          {dish.name}
                        </Link>

                        {/* Authentic dotted menu leader line */}
                        <span
                          aria-hidden="true"
                          className="flex-1 border-b border-dotted border-[#e0a458]/28 min-w-[16px] translate-y-[-3px]"
                        />

                        <span className="font-mono text-sm font-medium text-[#e0a458] tabular-nums whitespace-nowrap shrink-0">
                          {formatPKR(dish.price)}
                        </span>

                        <button
                          type="button"
                          onClick={() => addToCart({ dish, quantity: 1 })}
                          aria-label={`Add ${dish.name} to bag`}
                          className="no-print ml-1 inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#261d19] text-[#e0a458] hover:bg-[#c87d4b] hover:text-[#140f0d] transition-colors shrink-0 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="mt-0.5 flex items-center justify-between gap-3">
                        <p className="text-xs text-[#d6c5b3]/78 line-clamp-1">
                          {dish.shortDescription}
                        </p>
                        {dish.originalPrice && (
                          <span className="font-mono text-[10px] line-through text-[#a49282] tabular-nums shrink-0">
                            {formatPKR(dish.originalPrice)}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* Menu Folio Footer Note */}
          <footer className="mt-12 pt-6 border-t border-[#e0a458]/18 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-[#a49282]">
            <p>All meat dishes are 100% Zabiha Halal. Please inform your host of any food allergies.</p>
            <p className="font-mono tabular-nums text-[#d6c5b3]">Prices exclusive of 16% GST</p>
          </footer>
        </div>
      </article>
    </div>
  );
}
