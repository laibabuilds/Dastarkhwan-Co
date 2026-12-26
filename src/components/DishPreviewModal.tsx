import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, RotateCcw, Clock, Users, AlertCircle, ShoppingBag } from 'lucide-react';
import { Dish } from '../types';
import { formatPKR } from '../utils/format';
import { SafeImage } from './SafeImage';
import { useCart } from '../store/CartContext';

interface DishPreviewModalProps {
  dish: Dish | null;
  onClose: () => void;
}

export function DishPreviewModal({ dish, onClose }: DishPreviewModalProps) {
  const { addToCart, openCart } = useCart();
  const [rotX, setRotX] = useState(6);
  const [rotY, setRotY] = useState(-10);
  const [autoSpin, setAutoSpin] = useState(true);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (!dish || !autoSpin || dragging) return;
    let frame = 0;
    const start = performance.now();
    const animate = (now: number) => {
      const t = (now - start) * 0.0011;
      setRotY(Math.sin(t) * 16);
      setRotX(Math.cos(t * 0.7) * 6 + 3);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [autoSpin, dish, dragging]);

  useEffect(() => {
    if (!dish) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dish, onClose]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setAutoSpin(false);
    setRotY((prev) => Math.max(-28, Math.min(28, prev + e.movementX * 0.45)));
    setRotX((prev) => Math.max(-18, Math.min(18, prev - e.movementY * 0.4)));
  };

  return (
    <AnimatePresence>
      {dish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`3D preview of ${dish.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/82"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#261d19] shadow-2xl grid grid-cols-1 lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close 3D preview"
              className="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-lg bg-[#1a1412]/90 text-[#f4ede4] hover:text-[#e0a458] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Rotating 3D Dish Stage */}
            <div
              onPointerDown={() => setDragging(true)}
              onPointerUp={() => setDragging(false)}
              onPointerLeave={() => setDragging(false)}
              onPointerMove={handlePointerMove}
              className="lg:col-span-6 p-8 sm:p-10 bg-[#1a1412] flex flex-col items-center justify-center perspective-1200 cursor-grab active:cursor-grabbing select-none relative"
            >
              <div
                className="w-full max-w-[340px] aspect-[4/3] rounded-2xl overflow-hidden bg-[#261d19] shadow-[0_30px_70px_-15px_rgba(200,125,75,0.28)] preserve-3d"
                style={{
                  transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                  transition: dragging ? 'none' : 'transform 0.12s ease-out',
                }}
              >
                <SafeImage
                  src={dish.image}
                  alt={dish.imageAlt}
                  imagePosition={dish.imagePosition}
                  imageScale={dish.imageScale}
                  imageFilter={dish.imageFilter}
                  containerClassName="w-full h-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(125deg, rgba(255,255,255,0.14) 0%, transparent 45%, rgba(224,164,88,0.12) 100%)',
                  }}
                />
              </div>

              <div className="mt-6 flex items-center gap-3 text-xs text-[#a49282]">
                <span>Drag card to rotate</span>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => setAutoSpin((s) => !s)}
                  className="inline-flex items-center gap-1 text-[#e0a458] hover:text-[#f4ede4] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{autoSpin ? 'Pause Spin' : 'Auto Spin'}</span>
                </button>
              </div>
            </div>

            {/* Dish Specifications */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs tracking-[0.18em] uppercase text-[#e0a458]">
                  3D Dish Preview · {dish.category}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#f4ede4] leading-tight">
                  {dish.name}
                </h2>
                <p className="font-mono text-xl text-[#e0a458] tabular-nums">
                  {formatPKR(dish.price)}
                </p>
                <p className="text-sm text-[#d6c5b3] leading-relaxed">
                  {dish.fullDescription}
                </p>

                <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#c87d4b]/18 text-xs">
                  <div>
                    <span className="text-[#a49282] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#c87d4b]" />
                      Prep Time
                    </span>
                    <p className="font-mono text-sm text-[#f4ede4] mt-1 tabular-nums">
                      {dish.prepMinutes} mins
                    </p>
                  </div>
                  <div>
                    <span className="text-[#a49282] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#c87d4b]" />
                      Portion Size
                    </span>
                    <p className="text-sm text-[#f4ede4] mt-1">{dish.servingSize}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#e0a458] mb-1.5">
                    Key Ingredients
                  </h3>
                  <p className="text-xs text-[#d6c5b3] leading-relaxed">
                    {dish.ingredients.join(' · ')}
                  </p>
                </div>

                <div className="flex items-start gap-2 text-xs text-[#d6c5b3]">
                  <AlertCircle className="w-4 h-4 text-[#c87d4b] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#f4ede4]">Allergens:</strong>{' '}
                    {dish.allergens.join(', ')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart({ dish, quantity: 1 });
                  onClose();
                  openCart();
                }}
                className="w-full py-3.5 px-6 rounded-lg bg-[#c87d4b] text-[#1a1412] hover:bg-[#d98f5c] transition-colors font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Order · {formatPKR(dish.price)}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
