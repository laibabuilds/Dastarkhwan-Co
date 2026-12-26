import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import { useCart } from '../store/CartContext';
import { LAHORE_BRANCHES } from '../data/restaurant';
import { formatPKR } from '../utils/format';
import { OrderMethod, PlacedOrder } from '../types';
import { SafeImage } from '../components/SafeImage';

export default function OrderPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart, placeDemoOrder } = useCart();

  const [method, setMethod] = useState<OrderMethod>('delivery');
  const [branchId, setBranchId] = useState(LAHORE_BRANCHES[0].id);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [promoFeedback, setPromoFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  const selectedBranch = LAHORE_BRANCHES.find((b) => b.id === branchId) ?? LAHORE_BRANCHES[0];

  const discount = useMemo(() => {
    if (appliedPromo === 'LAHORE10' && subtotal >= 1500) {
      return Math.round(subtotal * 0.1);
    }
    if (appliedPromo === 'DAAWAT500' && subtotal >= 4000) {
      return 500;
    }
    return 0;
  }, [appliedPromo, subtotal]);

  const deliveryFee = method === 'pickup' || subtotal === 0 || subtotal >= 3000 ? 0 : 220;
  const taxable = Math.max(0, subtotal - discount);
  const tax = Math.round(taxable * 0.16);
  const grandTotal = taxable + tax + deliveryFee;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoFeedback({ type: 'err', text: 'Enter a promo code such as LAHORE10 or DAAWAT500.' });
      return;
    }
    if (code === 'LAHORE10') {
      if (subtotal < 1500) {
        setPromoFeedback({ type: 'err', text: 'LAHORE10 requires a minimum subtotal of PKR 1,500.' });
        return;
      }
      setAppliedPromo(code);
      setPromoFeedback({ type: 'ok', text: 'Applied 10% off your demo order.' });
    } else if (code === 'DAAWAT500') {
      if (subtotal < 4000) {
        setPromoFeedback({ type: 'err', text: 'DAAWAT500 requires a minimum subtotal of PKR 4,000.' });
        return;
      }
      setAppliedPromo(code);
      setPromoFeedback({ type: 'ok', text: 'Applied PKR 500 off your family order.' });
    } else {
      setPromoFeedback({ type: 'err', text: 'Code not recognized. Try LAHORE10 or DAAWAT500.' });
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setFormError('Your bag is empty. Please add a dish first.');
      return;
    }
    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Please enter a valid contact phone number (demo).');
      return;
    }
    if (method === 'delivery' && address.trim().length < 8) {
      setFormError('Please enter a Lahore delivery address (demo address is fine).');
      return;
    }

    setFormError('');
    const order = placeDemoOrder({
      method,
      branchName: selectedBranch.name,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: method === 'delivery' ? address.trim() : undefined,
      promoCode: appliedPromo || undefined,
      discount,
      deliveryFee,
    });
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#100F0E] min-h-[75vh] py-20 px-5 sm:px-8">
        <div className="max-w-2xl mx-auto bg-[#191715] border border-[#C98055]/40 p-8 sm:p-12 text-center">
          <CheckCircle2 className="w-12 h-12 text-[#C98055] mx-auto" strokeWidth={1.5} />
          <p className="text-xs tracking-[0.2em] uppercase text-[#C98055] mt-5">
            Simulated Order Confirmed
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[#F5EFE5] mt-2">
            Thank You, {confirmedOrder.customerName}
          </h1>
          <p className="mt-3 text-sm text-[#D7C6AE] leading-relaxed">
            No real payment was charged. This is a simulated demo order stored locally
            in your browser so you can follow it inside our tracking dashboard.
          </p>

          <div className="mt-8 border-y border-[#D7C6AE]/14 py-5 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left text-xs">
            <div>
              <p className="text-[#A69A8A]">Order Ref</p>
              <p className="font-mono text-sm text-[#F5EFE5] mt-1">{confirmedOrder.orderNumber}</p>
            </div>
            <div>
              <p className="text-[#A69A8A]">Fulfillment</p>
              <p className="text-sm text-[#F5EFE5] mt-1 capitalize">
                {confirmedOrder.method} · {confirmedOrder.branchName}
              </p>
            </div>
            <div>
              <p className="text-[#A69A8A]">Demo Total</p>
              <p className="font-mono text-sm text-[#C98055] mt-1 tabular-nums">
                {formatPKR(confirmedOrder.total)}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/track"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors"
            >
              <span>Track Demo Order</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center px-6 py-3 text-sm font-medium border border-[#D7C6AE]/30 text-[#F5EFE5] hover:border-[#C98055] transition-colors"
            >
              Back to Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
            Simulated Frontend Checkout
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
            Your Order Bag
          </h1>
          <p className="mt-3 text-sm text-[#D7C6AE] max-w-xl">
            Cart calculations, promo codes, and checkout work in real time inside your
            browser. No real cards are billed and no real food is dispatched.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12">
        {items.length === 0 ? (
          <div className="py-24 text-center border border-[#D7C6AE]/14 bg-[#191715]/50 px-6">
            <ShoppingBag className="w-10 h-10 text-[#C98055] mx-auto mb-4" strokeWidth={1.4} />
            <h2 className="font-serif text-3xl text-[#F5EFE5]">Your bag is currently empty</h2>
            <p className="mt-3 text-sm text-[#D7C6AE] max-w-md mx-auto">
              Add a Lahori Copper Mutton Karahi, Royal Saffron Biryani, or Double Smash
              Combo to test our live ordering experience.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/menu"
                className="px-6 py-3 text-sm font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors"
              >
                Explore Menu
              </Link>
              <Link
                to="/track"
                className="px-6 py-3 text-sm font-medium border border-[#D7C6AE]/30 text-[#F5EFE5] hover:border-[#C98055] transition-colors"
              >
                View Sample Order Tracking
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Bag items + Customer Form */}
            <div className="lg:col-span-7 space-y-12">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#D7C6AE]/14">
                  <h2 className="font-serif text-2xl text-[#F5EFE5]">Selected Plates</h2>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-[#A69A8A] hover:text-[#F5EFE5] cursor-pointer"
                  >
                    Clear Bag
                  </button>
                </div>

                <ul className="divide-y divide-[#D7C6AE]/14">
                  {items.map((item) => (
                    <li key={item.cartKey} className="py-6 flex gap-4 sm:gap-6">
                      <Link to={`/menu/${item.slug}`} className="w-24 h-20 sm:w-28 sm:h-24 shrink-0 overflow-hidden bg-[#191715]">
                        <SafeImage src={item.image} alt={item.name} containerClassName="w-full h-full" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            to={`/menu/${item.slug}`}
                            className="font-serif text-xl text-[#F5EFE5] hover:text-[#C98055] transition-colors"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.cartKey)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#8F8476] hover:text-[#A94F39] cursor-pointer p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-[#A69A8A] mt-1">
                          {item.portionLabel} · {item.spiceLabel}
                        </p>
                        {item.addOns.length > 0 && (
                          <p className="text-xs text-[#D7C6AE]/80 mt-0.5">
                            Add-ons: {item.addOns.map((a) => a.label).join(', ')}
                          </p>
                        )}
                        {item.specialInstructions && (
                          <p className="text-xs italic text-[#C98055] mt-1">
                            Note: “{item.specialInstructions}”
                          </p>
                        )}

                        <div className="mt-4 flex items-center justify-between gap-4">
                          <div className="inline-flex items-center border border-[#D7C6AE]/20 bg-[#191715]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartKey, -1)}
                              aria-label="Decrease quantity"
                              className="p-2 text-[#D7C6AE] hover:text-[#F5EFE5] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 font-mono text-sm tabular-nums text-[#F5EFE5]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartKey, 1)}
                              aria-label="Increase quantity"
                              className="p-2 text-[#D7C6AE] hover:text-[#F5EFE5] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-mono text-sm tabular-nums text-[#F5EFE5]">
                            {formatPKR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fulfillment & Customer Form */}
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-6 pt-6 border-t border-[#D7C6AE]/14">
                <h2 className="font-serif text-2xl text-[#F5EFE5]">Delivery &amp; Guest Details</h2>

                <div className="grid grid-cols-2 gap-3">
                  {(['delivery', 'pickup'] as OrderMethod[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMethod(m)}
                      className={[
                        'py-3 text-sm font-medium border transition-colors cursor-pointer capitalize',
                        method === m
                          ? 'bg-[#A65F36] border-[#A65F36] text-[#F5EFE5]'
                          : 'bg-[#191715] border-[#D7C6AE]/18 text-[#D7C6AE] hover:border-[#C98055]',
                      ].join(' ')}
                    >
                      {m === 'delivery' ? 'Lahore Delivery' : 'Express Pickup'}
                    </button>
                  ))}
                </div>

                <div>
                  <label htmlFor="order-branch" className="block text-xs tracking-[0.14em] uppercase text-[#C98055] mb-2">
                    Preparing Branch
                  </label>
                  <select
                    id="order-branch"
                    value={branchId}
                    onChange={(e) => setBranchId(e.target.value)}
                    className="w-full p-3 bg-[#191715] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5]"
                  >
                    {LAHORE_BRANCHES.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} — {b.district}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="order-name" className="block text-xs tracking-[0.14em] uppercase text-[#C98055] mb-2">
                      Full Name *
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ayesha Khan"
                      className="w-full p-3 bg-[#191715] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5] placeholder:text-[#8F8476]"
                    />
                  </div>
                  <div>
                    <label htmlFor="order-phone" className="block text-xs tracking-[0.14em] uppercase text-[#C98055] mb-2">
                      Phone Number (Demo) *
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full p-3 bg-[#191715] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5] placeholder:text-[#8F8476]"
                    />
                  </div>
                </div>

                {method === 'delivery' && (
                  <div>
                    <label htmlFor="order-address" className="block text-xs tracking-[0.14em] uppercase text-[#C98055] mb-2">
                      Delivery Address (Demo) *
                    </label>
                    <textarea
                      id="order-address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Street / Block, Lahore..."
                      className="w-full p-3 bg-[#191715] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5] placeholder:text-[#8F8476]"
                    />
                  </div>
                )}

                {formError && (
                  <p role="alert" className="text-sm text-[#F5EFE5] bg-[#A94F39]/35 border border-[#A94F39] px-4 py-3">
                    {formError}
                  </p>
                )}
              </form>
            </div>

            {/* Right: Order Summary & Promo Code */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#191715] border border-[#D7C6AE]/16 p-6 sm:p-8 space-y-6">
              <h2 className="font-serif text-2xl text-[#F5EFE5]">Order Summary</h2>

              <form onSubmit={handleApplyPromo} className="space-y-2">
                <label htmlFor="promo-code" className="block text-xs text-[#A69A8A]">
                  Promo Code (try LAHORE10 or DAAWAT500)
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-3 py-2.5 bg-[#100F0E] border border-[#D7C6AE]/20 text-sm text-[#F5EFE5] uppercase placeholder:normal-case placeholder:text-[#8F8476]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 text-xs font-medium bg-[#100F0E] border border-[#C98055] text-[#F5EFE5] hover:bg-[#A65F36] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p className={promoFeedback.type === 'ok' ? 'text-xs text-[#C98055]' : 'text-xs text-[#E07C64]'}>
                    {promoFeedback.text}
                  </p>
                )}
              </form>

              <dl className="space-y-3 border-t border-[#D7C6AE]/14 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#D7C6AE]">Subtotal</dt>
                  <dd className="font-mono tabular-nums text-[#F5EFE5]">{formatPKR(subtotal)}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#C98055]">
                    <dt>Promo ({appliedPromo})</dt>
                    <dd className="font-mono tabular-nums">-{formatPKR(discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#D7C6AE]">Tax (16% GST)</dt>
                  <dd className="font-mono tabular-nums text-[#F5EFE5]">{formatPKR(tax)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#D7C6AE]">
                    Delivery Charge
                    {method === 'delivery' && subtotal >= 3000 && (
                      <span className="text-xs text-[#C98055] block">Free over PKR 3,000</span>
                    )}
                  </dt>
                  <dd className="font-mono tabular-nums text-[#F5EFE5]">
                    {deliveryFee === 0 ? 'Free' : formatPKR(deliveryFee)}
                  </dd>
                </div>
                <div className="flex justify-between pt-4 border-t border-[#D7C6AE]/14 text-base font-medium">
                  <dt className="text-[#F5EFE5]">Simulated Total</dt>
                  <dd className="font-mono tabular-nums text-[#F5EFE5]">{formatPKR(grandTotal)}</dd>
                </div>
              </dl>

              <button
                type="submit"
                form="checkout-form"
                className="w-full py-4 px-6 bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors font-medium text-sm cursor-pointer"
              >
                Place Simulated Order · {formatPKR(grandTotal)}
              </button>

              <p className="text-xs text-[#A69A8A] leading-relaxed">
                Cash on Delivery / Simulated Card Demonstration only. No real financial
                information is requested or processed.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
