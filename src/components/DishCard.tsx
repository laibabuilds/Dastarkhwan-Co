import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Box } from 'lucide-react';
import { Dish } from '../types';
import { formatPKR } from '../utils/format';
import { SafeImage } from './SafeImage';
import { useCart } from '../store/CartContext';

interface DishCardProps {
  dish: Dish;
  tone?: 'dark' | 'light';
  onOpen3D?: (dish: Dish) => void;
  eagerImage?: boolean;
  variant?: 'vertical' | 'wide';
}

export function DishCard({
  dish,
  onOpen3D,
  eagerImage = false,
  variant = 'vertical',
}: DishCardProps) {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ dish, quantity: 1 });
  };

  const handle3DClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onOpen3D?.(dish);
  };

  const isDeal = dish.category === 'Curated Deals' || dish.dietary.includes('Deal');
  const isWide = variant === 'wide';

  return (
    <article
      className={[
        'flex h-full w-full rounded-2xl bg-[#261d19] shadow-[0_14px_34px_-16px_rgba(0,0,0,0.68)] hover:shadow-[0_22px_46px_-18px_rgba(200,125,75,0.28)] transition-all duration-300 hover:-translate-y-0.5 overflow-hidden group',
        isWide ? 'flex-col md:flex-row' : 'flex-col',
      ].join(' ')}
    >
      {/* Full-bleed edge-to-edge photo container */}
      <div
        className={[
          'relative shrink-0 overflow-hidden bg-[#140f0d]',
          isWide
            ? 'aspect-[4/3] w-full md:w-[50%] md:aspect-auto md:min-h-[248px]'
            : 'aspect-[4/3] w-full',
        ].join(' ')}
      >
        <Link to={`/menu/${dish.slug}`} className="block w-full h-full">
          <SafeImage
            src={dish.image}
            alt={dish.imageAlt}
            fallbackTitle={dish.name}
            loading={eagerImage ? 'eager' : 'lazy'}
            imagePosition={dish.imagePosition}
            imageScale={dish.imageScale}
            imageFilter={dish.imageFilter}
            containerClassName="w-full h-full"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1a1412]/72 to-transparent pointer-events-none"
          />
        </Link>

        {/* Saffron Gold "3D Preview" trigger on signature dishes */}
        {dish.has3dPreview && onOpen3D && (
          <button
            type="button"
            onClick={handle3DClick}
            className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold tracking-wide bg-[#e0a458] text-[#1a1412] hover:bg-[#f4ede4] transition-colors shadow-md cursor-pointer"
          >
            <Box className="w-3.5 h-3.5" />
            <span>3D Preview</span>
          </button>
        )}

        {/* Deep Emerald subtle badge strictly for Curated Deals */}
        {isDeal && (
          <span className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#1d4d3e] text-[#d7efe5]">
            Tasting Value
          </span>
        )}
      </div>

      {/* Snug content area — zero hollow min-height gaps */}
      <div className="flex flex-col justify-between flex-1 p-4 sm:p-5 gap-3 min-w-0">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-x-2 text-[11px] text-[#a49282] truncate">
            <span className="shrink-0">{dish.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#e0a458] truncate">{dish.dietary.slice(0, 2).join(' · ')}</span>
          </div>

          <Link to={`/menu/${dish.slug}`} className="block">
            <h3
              className={[
                'font-serif font-semibold text-[#f4ede4] group-hover:text-[#e0a458] transition-colors leading-[1.15]',
                isWide ? 'text-[1.45rem] sm:text-[1.6rem] line-clamp-2' : 'text-[1.32rem] line-clamp-2',
              ].join(' ')}
            >
              {dish.name}
            </h3>
          </Link>

          <p className="text-[13px] leading-snug text-[#d6c5b3]/90 line-clamp-2">
            {dish.shortDescription}
          </p>

          {isWide && (
            <p className="hidden md:block text-[11px] text-[#a49282] pt-1 truncate">
              {dish.servingSize} · {dish.prepMinutes} min prep
            </p>
          )}
        </div>

        <div className="pt-3 flex items-center justify-between gap-3 border-t border-[#c87d4b]/14">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="font-mono text-[15px] font-medium tabular-nums text-[#f4ede4] whitespace-nowrap">
              {formatPKR(dish.price)}
            </span>
            {dish.originalPrice && (
              <span className="font-mono text-xs line-through tabular-nums text-[#a49282] whitespace-nowrap">
                {formatPKR(dish.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide bg-[#c87d4b] text-[#1a1412] hover:bg-[#e0a458] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={`Add ${dish.name} to order`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
