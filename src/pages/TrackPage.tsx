import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Bike, Clock, MapPin, Phone, ArrowRight } from 'lucide-react';
import { useCart } from '../store/CartContext';
import { formatPKR } from '../utils/format';

export default function TrackPage() {
  const { activeOrder, advanceOrderStage, setOrderStage } = useCart();

  if (!activeOrder) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-[#100F0E]">
        <h1 className="font-serif text-4xl text-[#F5EFE5]">No Active Demo Order</h1>
        <p className="mt-3 text-sm text-[#D7C6AE]">
          Place a simulated order from the menu to track it step by step.
        </p>
        <Link
          to="/menu"
          className="mt-7 px-6 py-3 text-sm font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  const stages = [
    {
      title: 'Order Received',
      detail: `Logged by ${activeOrder.branchName} ticket rail.`,
    },
    {
      title: 'Preparing',
      detail: 'Copper handi tempering, cast-iron grilling, and spice finishing.',
    },
    {
      title: 'Quality Checking',
      detail: 'Temperature verified, chutney seals inspected, naan vented crisp.',
    },
    {
      title: activeOrder.method === 'delivery' ? 'Out for Delivery' : 'Ready for Pickup',
      detail:
        activeOrder.method === 'delivery'
          ? 'En route in an insulated copper-box carrier.'
          : 'Waiting warm at the Express Pickup Counter.',
    },
    {
      title: 'Completed',
      detail: 'Enjoy your meal — thank you for dining with Dastarkhwan & Co.',
    },
  ];

  const isComplete = activeOrder.stageIndex >= stages.length - 1;

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
              Simulated Demo Tracking
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
              Order <span className="font-mono text-3xl sm:text-4xl">{activeOrder.orderNumber}</span>
            </h1>
            <p className="mt-3 text-sm text-[#D7C6AE]">
              {activeOrder.branchName} ·{' '}
              <span className="capitalize">{activeOrder.method}</span> · Simulated status updates
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={advanceOrderStage}
              disabled={isComplete}
              className="px-5 py-2.5 text-xs font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {isComplete ? 'Order Completed' : 'Advance Demo Stage'}
            </button>
            <button
              type="button"
              onClick={() => setOrderStage(0)}
              className="px-4 py-2.5 text-xs border border-[#D7C6AE]/25 text-[#D7C6AE] hover:text-[#F5EFE5] transition-colors cursor-pointer"
            >
              Replay from Step 1
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Progress timeline */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between text-sm bg-[#191715] border border-[#D7C6AE]/14 px-5 py-4">
            <span className="inline-flex items-center gap-2 text-[#D7C6AE]">
              <Clock className="w-4 h-4 text-[#C98055]" />
              <span>Estimated Remaining (Demo)</span>
            </span>
            <span className="font-mono text-base tabular-nums text-[#F5EFE5]">
              {isComplete ? 'Arrived' : `~${activeOrder.estimatedMinutes} mins`}
            </span>
          </div>

          <ol className="divide-y divide-[#D7C6AE]/14 border-y border-[#D7C6AE]/14">
            {stages.map((stage, idx) => {
              const done = idx < activeOrder.stageIndex;
              const current = idx === activeOrder.stageIndex;
              return (
                <li key={stage.title}>
                  <button
                    type="button"
                    onClick={() => setOrderStage(idx)}
                    className="w-full py-6 px-2 flex items-start gap-5 text-left hover:bg-[#191715]/60 transition-colors cursor-pointer"
                  >
                    <span
                      className={[
                        'w-8 h-8 shrink-0 flex items-center justify-center border text-xs font-mono',
                        done
                          ? 'bg-[#A65F36] border-[#A65F36] text-[#F5EFE5]'
                          : current
                          ? 'bg-[#F5EFE5] border-[#F5EFE5] text-[#191715] font-semibold'
                          : 'border-[#D7C6AE]/25 text-[#8F8476]',
                      ].join(' ')}
                    >
                      {done ? <Check className="w-4 h-4" /> : idx + 1}
                    </span>
                    <div>
                      <p
                        className={[
                          'font-serif text-2xl font-semibold',
                          done || current ? 'text-[#F5EFE5]' : 'text-[#8F8476]',
                        ].join(' ')}
                      >
                        {stage.title}
                        {current && (
                          <span className="ml-3 text-xs font-sans font-normal tracking-wide uppercase text-[#C98055]">
                            Current Step
                          </span>
                        )}
                      </p>
                      <p className="text-sm text-[#D7C6AE]/80 mt-1">{stage.detail}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Simulated Rider / Counter Info */}
          <div className="bg-[#191715] border border-[#D7C6AE]/14 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 flex items-center justify-center bg-[#A65F36]/20 border border-[#C98055]/40 text-[#C98055] shrink-0">
                <Bike className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#C98055]">
                  {activeOrder.method === 'delivery' ? 'Assigned Rider (Simulated)' : 'Pickup Host (Simulated)'}
                </p>
                <p className="font-serif text-xl text-[#F5EFE5] mt-1">{activeOrder.riderName}</p>
                <p className="text-xs text-[#A69A8A] mt-0.5">{activeOrder.riderVehicle}</p>
              </div>
            </div>
            <div className="text-xs text-[#D7C6AE] space-y-1.5">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C98055]" />
                <span className="font-mono">{activeOrder.riderPhone}</span>
              </p>
              {activeOrder.address && (
                <p className="flex items-start gap-2 max-w-xs">
                  <MapPin className="w-3.5 h-3.5 text-[#C98055] shrink-0 mt-0.5" />
                  <span>{activeOrder.address}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right: Order Receipt Summary */}
        <aside className="lg:col-span-5 bg-[#191715] border border-[#D7C6AE]/14 p-6 sm:p-8 space-y-5">
          <h2 className="font-serif text-2xl text-[#F5EFE5]">Order Receipt</h2>
          <ul className="divide-y divide-[#D7C6AE]/12 text-sm">
            {activeOrder.items.map((item) => (
              <li key={item.cartKey} className="py-3.5 flex justify-between gap-4">
                <div>
                  <p className="text-[#F5EFE5]">
                    {item.quantity} × {item.name}
                  </p>
                  <p className="text-xs text-[#A69A8A] mt-0.5">
                    {item.portionLabel} · {item.spiceLabel}
                  </p>
                </div>
                <span className="font-mono tabular-nums text-[#F5EFE5] shrink-0">
                  {formatPKR(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="space-y-2.5 pt-4 border-t border-[#D7C6AE]/14 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#D7C6AE]">Subtotal</dt>
              <dd className="font-mono tabular-nums text-[#F5EFE5]">{formatPKR(activeOrder.subtotal)}</dd>
            </div>
            {activeOrder.discount > 0 && (
              <div className="flex justify-between text-[#C98055]">
                <dt>Discount ({activeOrder.promoCode})</dt>
                <dd className="font-mono tabular-nums">-{formatPKR(activeOrder.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#D7C6AE]">Tax (16% GST)</dt>
              <dd className="font-mono tabular-nums text-[#F5EFE5]">
                {formatPKR(activeOrder.tax ?? 0)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#D7C6AE]">Delivery</dt>
              <dd className="font-mono tabular-nums text-[#F5EFE5]">
                {activeOrder.deliveryFee === 0 ? 'Free' : formatPKR(activeOrder.deliveryFee)}
              </dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#D7C6AE]/14 text-base font-medium">
              <dt className="text-[#F5EFE5]">Total</dt>
              <dd className="font-mono tabular-nums text-[#F5EFE5]">{formatPKR(activeOrder.total)}</dd>
            </div>
          </dl>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-xs text-[#C98055] hover:text-[#F5EFE5] pt-2"
          >
            <span>Order something else</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
