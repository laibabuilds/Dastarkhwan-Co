import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import { useCart } from '../store/CartContext';
import { OrderMethod, PlacedOrder } from '../types';
import { formatPKR } from '../utils/format';
import { SafeImage } from './SafeImage';

export function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    items,
    subtotal,
    updateQuantity,
    removeItem,
    placeDemoOrder,
  } = useCart();

  const [method, setMethod] = useState<OrderMethod>('delivery');
  const [confirmed, setConfirmed] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [closeCart, isCartOpen]);

  const deliveryFee = method === 'pickup' || subtotal === 0 || subtotal >= 3000 ? 0 : 220;
  const tax = Math.round(subtotal * 0.16);
  const grandTotal = subtotal + tax + deliveryFee;

  const handlePlaceOrder = () => {
    if (items.length === 0) return;
    const order = placeDemoOrder({
      method,
      branchName: 'Gulberg III Flagship',
      customerName: 'Guest Diner',
      phone: '+92 300 0000104 (Demo)',
      address: method === 'delivery' ? 'Lahore Demo Address' : undefined,
      discount: 0,
      deliveryFee,
    });
    setConfirmed(order);
  };

  const handleClose = () => {
    setConfirmed(null);
    closeCart();
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Order Cart Drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#261d19] h-full flex flex-col shadow-2xl"
          >
            <div className="bg-[#261d19] border-b border-[#c87d4b]/18 px-6 py-5 flex items-center justify-between shrink-0">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#e0a458]">
                  Your Table Order
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#f4ede4]">
                  Dining Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close cart drawer"
                className="w-9 h-9 rounded-lg bg-[#1a1412] text-[#d6c5b3] hover:text-[#f4ede4] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmed ? (
              <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center text-center space-y-5">
                <div className="w-14 h-14 rounded-full bg-[#1d4d3e] text-[#d7efe5] flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#e0a458]">
                    Order Confirmed
                  </p>
                  <h3 className="font-serif text-3xl font-semibold text-[#f4ede4] mt-1.5">
                    Ref: {confirmed.orderNumber}
                  </h3>
                  <p className="text-sm text-[#d6c5b3] mt-2 leading-relaxed">
                    Your preview {confirmed.method} order totaling{' '}
                    <span className="font-mono text-[#f4ede4]">{formatPKR(confirmed.total)}</span>{' '}
                    has been saved locally.
                  </p>
                </div>
                <div className="w-full space-y-2.5 pt-2">
                  <Link
                    to="/track"
                    onClick={handleClose}
                    className="w-full py-3 rounded-lg bg-[#c87d4b] text-[#1a1412] hover:bg-[#d98f5c] font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    <span>Track Order Progress</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full py-3 rounded-lg bg-[#1a1412] text-[#f4ede4] hover:bg-[#2e241f] text-sm cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
                <ShoppingBag className="w-10 h-10 text-[#c87d4b]" strokeWidth={1.4} />
                <h3 className="font-serif text-2xl text-[#f4ede4]">Your dining bag is empty</h3>
                <p className="text-sm text-[#a49282]">
                  Explore our curated deals, charcoal mains, and saffron desserts to begin.
                </p>
                <a
                  href="#menu"
                  onClick={handleClose}
                  className="mt-2 px-6 py-2.5 rounded-lg text-xs font-semibold bg-[#c87d4b] text-[#1a1412] hover:bg-[#d98f5c]"
                >
                  Browse Menu
                </a>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {/* Delivery / Pickup Toggle */}
                  <div className="grid grid-cols-2 rounded-lg bg-[#1a1412] p-1">
                    {(['delivery', 'pickup'] as OrderMethod[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMethod(m)}
                        className={[
                          'py-2 rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer',
                          method === m
                            ? 'bg-[#c87d4b] text-[#1a1412]'
                            : 'text-[#d6c5b3] hover:text-[#f4ede4]',
                        ].join(' ')}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  <ul className="divide-y divide-[#c87d4b]/14">
                    {items.map((item) => (
                      <li key={item.cartKey} className="py-4 flex gap-3.5">
                        <div className="w-16 h-16 shrink-0 rounded-lg bg-[#1a1412] overflow-hidden">
                          <SafeImage src={item.image} alt={item.name} containerClassName="w-full h-full" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-serif text-base font-semibold text-[#f4ede4] leading-tight">
                              {item.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => removeItem(item.cartKey)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#a49282] hover:text-[#e0a458] cursor-pointer p-0.5"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#a49282] mt-0.5">
                            {formatPKR(item.unitPrice)} each
                          </p>
                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-md bg-[#1a1412]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, -1)}
                                aria-label="Decrease quantity"
                                className="p-1.5 text-[#d6c5b3] hover:text-[#f4ede4] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 font-mono text-xs tabular-nums text-[#f4ede4]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, 1)}
                                aria-label="Increase quantity"
                                className="p-1.5 text-[#d6c5b3] hover:text-[#f4ede4] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-mono text-xs tabular-nums text-[#f4ede4]">
                              {formatPKR(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Totals Footer */}
                <div className="border-t border-[#c87d4b]/18 bg-[#1a1412] px-6 py-5 space-y-4 shrink-0">
                  <dl className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-[#a49282]">Subtotal</dt>
                      <dd className="font-mono tabular-nums text-[#f4ede4]">{formatPKR(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#a49282]">Tax (16% GST)</dt>
                      <dd className="font-mono tabular-nums text-[#f4ede4]">{formatPKR(tax)}</dd>
                    </div>
                    {method === 'delivery' && (
                      <div className="flex justify-between">
                        <dt className="text-[#a49282]">Delivery</dt>
                        <dd className="font-mono tabular-nums text-[#f4ede4]">
                          {deliveryFee === 0 ? 'Free' : formatPKR(deliveryFee)}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between pt-2.5 border-t border-[#c87d4b]/15 text-sm font-semibold">
                      <dt className="text-[#f4ede4]">Grand Total</dt>
                      <dd className="font-mono tabular-nums text-[#e0a458]">{formatPKR(grandTotal)}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    className="w-full py-3.5 rounded-lg bg-[#c87d4b] text-[#1a1412] hover:bg-[#d98f5c] transition-colors font-semibold text-sm cursor-pointer"
                  >
                    Place Order · {formatPKR(grandTotal)}
                  </button>

                  <Link
                    to="/order"
                    onClick={closeCart}
                    className="block text-center text-xs text-[#a49282] hover:text-[#e0a458]"
                  >
                    Have a promo code? Open full checkout
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
