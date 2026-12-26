import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Clock, Thermometer, AlertCircle, Check } from 'lucide-react';
import { DISHES, getDishBySlug } from '../data/dishes';
import { DishAddOn } from '../types';
import { useCart } from '../store/CartContext';
import { formatPKR, getSpiceLabel } from '../utils/format';
import { SafeImage } from '../components/SafeImage';
import { DishCard } from '../components/DishCard';

export default function DishDetailPage() {
  const { slug } = useParams();
  const dish = slug ? getDishBySlug(slug) : undefined;
  const { addToCart } = useCart();

  const [selectedPortionIdx, setSelectedPortionIdx] = useState(0);
  const [spiceLevel, setSpiceLevel] = useState<number>(dish?.spiceLevel ?? 2);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setSelectedPortionIdx(0);
    setSpiceLevel(dish?.spiceLevel ?? 2);
    setSelectedAddOns([]);
    setQuantity(1);
    setNotes('');
  }, [dish?.id, dish?.spiceLevel]);

  const related = useMemo(() => {
    if (!dish) return [];
    return DISHES.filter((d) => d.id !== dish.id && (d.category === dish.category || d.featured)).slice(0, 3);
  }, [dish]);

  if (!dish) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-[#100F0E]">
        <h1 className="font-serif text-4xl text-[#F5EFE5]">Dish Not Found</h1>
        <p className="mt-3 text-sm text-[#D7C6AE] max-w-md">
          We couldn’t find that plate on today’s menu. Browse our full collection below.
        </p>
        <Link
          to="/menu"
          className="mt-7 px-6 py-3 text-sm font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors"
        >
          Back to Full Menu
        </Link>
      </div>
    );
  }

  const portion = dish.portions[selectedPortionIdx] ?? dish.portions[0];
  const chosenAddOnObjs: DishAddOn[] = dish.addOns.filter((a) => selectedAddOns.includes(a.id));
  const addOnTotal = chosenAddOnObjs.reduce((sum, a) => sum + a.price, 0);
  const unitTotal = dish.price + (portion?.priceDelta ?? 0) + addOnTotal;
  const lineTotal = unitTotal * quantity;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    addToCart({
      dish,
      portionLabel: portion?.label,
      portionDelta: portion?.priceDelta ?? 0,
      spiceLevel,
      addOns: chosenAddOnObjs,
      quantity,
      specialInstructions: notes.trim() || undefined,
    });
  };

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10">
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-sm text-[#D7C6AE] hover:text-[#C98055] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Menu</span>
        </Link>

        {/* Sticky split layout: Photography Left, Contiguous Purchase Module Right */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-6">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#191715]">
              <SafeImage
                src={dish.image}
                alt={dish.imageAlt}
                fallbackTitle={dish.name}
                containerClassName="w-full h-full"
                imagePosition={dish.imagePosition}
                imageScale={dish.imageScale}
                imageFilter={dish.imageFilter}
                loading="eager"
              />
            </div>

            {/* Kitchen Metadata Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-b border-[#D7C6AE]/14 py-5 text-xs">
              <div>
                <p className="text-[#A69A8A] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C98055]" />
                  <span>Prep Time</span>
                </p>
                <p className="mt-1 font-mono text-sm text-[#F5EFE5] tabular-nums">
                  {dish.prepMinutes} mins
                </p>
              </div>
              <div>
                <p className="text-[#A69A8A] flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-[#C98055]" />
                  <span>Service</span>
                </p>
                <p className="mt-1 text-sm text-[#F5EFE5]">{dish.servingTemp}</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[#A69A8A]">Portion &amp; Dietary</p>
                <p className="mt-1 text-sm text-[#F5EFE5]">
                  {dish.servingSize ? `${dish.servingSize} · ` : ''}
                  {dish.dietary.join(' · ')}
                </p>
              </div>
            </div>

            {/* Ingredients, Prep Notes, Shelf Life & Allergens */}
            <div className="space-y-5 text-sm">
              <div>
                <h2 className="font-serif text-xl text-[#F5EFE5] mb-2">Key Ingredients</h2>
                <p className="text-[#D7C6AE] leading-relaxed">{dish.ingredients.join(' · ')}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#D7C6AE]/14">
                <div>
                  <h3 className="text-xs tracking-[0.16em] uppercase text-[#C98055] mb-1.5">
                    Preparation Notes
                  </h3>
                  <p className="text-[#D7C6AE] leading-relaxed">{dish.prepNotes}</p>
                </div>
                <div>
                  <h3 className="text-xs tracking-[0.16em] uppercase text-[#C98055] mb-1.5">
                    Freshness &amp; Shelf Life
                  </h3>
                  <p className="text-[#D7C6AE] leading-relaxed">{dish.shelfLife}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-[#D7C6AE]/14 flex items-start gap-2.5 text-xs text-[#D7C6AE]">
                <AlertCircle className="w-4 h-4 text-[#C98055] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-[#F5EFE5]">Allergens:</strong>{' '}
                  {dish.allergens.join(', ')}. Prepared in a kitchen handling gluten, dairy, and nuts.
                </p>
              </div>
            </div>
          </div>

          {/* Right Purchase & Customization Module */}
          <div className="lg:col-span-6 space-y-8">
            <div className="border-b border-[#D7C6AE]/14 pb-6">
              <p className="text-xs tracking-[0.18em] uppercase text-[#C98055]">
                {dish.category}
                {dish.urduSubtitle ? ` · ${dish.urduSubtitle}` : ''}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5] mt-2 leading-tight">
                {dish.name}
              </h1>
              <p className="mt-4 text-[15px] text-[#D7C6AE] leading-relaxed">
                {dish.fullDescription}
              </p>
              <p className="mt-5 font-mono text-2xl font-medium text-[#F5EFE5] tabular-nums">
                {formatPKR(unitTotal)}
                <span className="text-xs font-sans font-normal text-[#A69A8A] ml-2">
                  per selection (demo price)
                </span>
              </p>
            </div>

            {/* Portion Selection */}
            <div>
              <h2 className="text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#C98055] mb-3">
                01. Choose Portion
              </h2>
              <div className="space-y-2.5">
                {dish.portions.map((opt, i) => {
                  const active = i === selectedPortionIdx;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedPortionIdx(i)}
                      className={[
                        'w-full flex items-center justify-between p-4 border text-left transition-colors cursor-pointer',
                        active
                          ? 'bg-[#191715] border-[#C98055] text-[#F5EFE5]'
                          : 'bg-transparent border-[#D7C6AE]/18 text-[#D7C6AE] hover:border-[#D7C6AE]/45',
                      ].join(' ')}
                    >
                      <div>
                        <p className="text-sm font-medium">{opt.label}</p>
                        <p className="text-xs text-[#A69A8A] mt-0.5">{opt.servingNote}</p>
                      </div>
                      <span className="font-mono text-xs tabular-nums whitespace-nowrap ml-4">
                        {opt.priceDelta === 0
                          ? 'Included'
                          : opt.priceDelta > 0
                          ? `+${formatPKR(opt.priceDelta)}`
                          : formatPKR(opt.priceDelta)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Spice Customization */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#C98055]">
                  02. Spice Level
                </h2>
                <span className="text-xs text-[#D7C6AE]">{getSpiceLabel(spiceLevel)}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[0, 1, 2, 3].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSpiceLevel(lvl)}
                    className={[
                      'py-2.5 px-3 text-xs border transition-colors cursor-pointer',
                      spiceLevel === lvl
                        ? 'bg-[#A65F36] border-[#A65F36] text-[#F5EFE5] font-medium'
                        : 'border-[#D7C6AE]/18 text-[#D7C6AE] hover:border-[#C98055]',
                    ].join(' ')}
                  >
                    {['Mild', 'Warm', 'Medium', 'Fiery'][lvl]}
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div>
              <h2 className="text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#C98055] mb-3">
                03. Pair With Sides &amp; Add-Ons
              </h2>
              <div className="space-y-2">
                {dish.addOns.map((addOn) => {
                  const checked = selectedAddOns.includes(addOn.id);
                  return (
                    <button
                      key={addOn.id}
                      type="button"
                      onClick={() => toggleAddOn(addOn.id)}
                      className={[
                        'w-full flex items-center justify-between px-4 py-3 border text-left text-sm transition-colors cursor-pointer',
                        checked
                          ? 'bg-[#191715] border-[#C98055] text-[#F5EFE5]'
                          : 'border-[#D7C6AE]/16 text-[#D7C6AE] hover:border-[#D7C6AE]/40',
                      ].join(' ')}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={[
                            'w-4 h-4 flex items-center justify-center border',
                            checked ? 'bg-[#A65F36] border-[#A65F36]' : 'border-[#8F8476]',
                          ].join(' ')}
                        >
                          {checked && <Check className="w-3 h-3 text-[#F5EFE5]" />}
                        </span>
                        <span>{addOn.label}</span>
                      </span>
                      <span className="font-mono text-xs tabular-nums">
                        +{formatPKR(addOn.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Special instructions */}
            <div>
              <label
                htmlFor="dish-notes"
                className="block text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#C98055] mb-2"
              >
                04. Kitchen Note (Optional)
              </label>
              <textarea
                id="dish-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="No cilantro, extra lime wedge, sauce on the side..."
                className="w-full p-3.5 bg-[#191715] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5] placeholder:text-[#8F8476]"
              />
            </div>

            {/* Quantity & Add to Bag CTA */}
            <div className="pt-4 border-t border-[#D7C6AE]/14 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="inline-flex items-center justify-between border border-[#D7C6AE]/25 bg-[#191715] px-2 py-2 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-[#D7C6AE] hover:text-[#F5EFE5] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-mono text-base tabular-nums text-[#F5EFE5]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="p-2 text-[#D7C6AE] hover:text-[#F5EFE5] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-4 px-6 bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors font-medium text-sm flex items-center justify-between cursor-pointer"
              >
                <span>Add to Bag</span>
                <span className="font-mono tabular-nums">{formatPKR(lineTotal)}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Related Dishes */}
        <section className="mt-24 pt-16 border-t border-[#D7C6AE]/14">
          <h2 className="font-serif text-3xl text-[#F5EFE5] mb-10">
            Also Lovely at the Table
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <DishCard key={item.id} dish={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
