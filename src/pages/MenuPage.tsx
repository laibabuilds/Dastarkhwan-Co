import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { DISHES, MENU_CATEGORIES, warnDuplicateDishImages } from '../data/dishes';
import { DietaryTag, Dish, MenuCategory } from '../types';
import { DishCard } from '../components/DishCard';
import { DishPreviewModal } from '../components/DishPreviewModal';

const DIETARY_OPTIONS: DietaryTag[] = [
  'Deal',
  "Chef's Pick",
  'Halal',
  'Vegan',
  'Spicy',
  'Gluten-Free',
  'Vegetarian',
];

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'prep';

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') as MenuCategory | null;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>(
    initialCat && MENU_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [dietary, setDietary] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [previewDish, setPreviewDish] = useState<Dish | null>(null);

  const handleCategoryChange = (next: string) => {
    setCategory(next);
    if (next === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredDishes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DISHES.filter((dish) => {
      if (category !== 'All' && dish.category !== category) return false;
      if (dietary !== 'All' && !dish.dietary.includes(dietary as DietaryTag)) return false;
      if (
        q &&
        !dish.name.toLowerCase().includes(q) &&
        !dish.shortDescription.toLowerCase().includes(q) &&
        !dish.ingredients.some((ing) => ing.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'prep':
          return a.prepMinutes - b.prepMinutes;
        default:
          return b.popularScore - a.popularScore;
      }
    });
  }, [category, dietary, query, sortBy]);

  useEffect(() => {
    warnDuplicateDishImages(filteredDishes, `MenuPage/${category}`);
  }, [category, filteredDishes]);

  return (
    <div className="bg-[#1a1412] min-h-screen pb-20">
      <section className="bg-[#140f0d] bg-heritage-warmth py-12 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#e0a458] mb-2.5">
              Curated Culinary Catalog
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#f4ede4]">
              The Dastarkhwan Menu
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#d6c5b3] max-w-2xl">
              Browse all 34 dishes and curated dining deals. Tap any saffron 3D Preview
              badge to spin the dish and inspect ingredients and allergens.
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
            <Link
              to="/full-menu"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#c87d4b] text-[#140f0d] hover:bg-[#e0a458] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>View Full Menu Sheet</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <p className="font-mono text-sm tabular-nums text-[#e0a458]">
              Showing {filteredDishes.length} of {DISHES.length} items
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-8">
        <div className="flex flex-wrap gap-2 pb-5 border-b border-[#e0a458]/14">
          {['All', ...MENU_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={[
                'px-4 py-2 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap',
                category === cat
                  ? 'bg-[#c87d4b] text-[#140f0d] font-semibold'
                  : 'bg-[#261d19] text-[#d6c5b3] hover:text-[#e0a458] hover:bg-[#2e241f]',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 py-5 border-b border-[#e0a458]/12">
          <div className="md:col-span-6 relative">
            <label htmlFor="menu-search" className="sr-only">
              Search dishes
            </label>
            <Search className="w-4 h-4 text-[#e0a458] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes or ingredients..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#261d19] text-sm text-[#f4ede4] placeholder:text-[#a49282] focus:outline-none focus:ring-2 focus:ring-[#e0a458]/50"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by dietary tag"
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#261d19] text-sm text-[#f4ede4] focus:outline-none focus:ring-2 focus:ring-[#e0a458]/50"
            >
              <option value="All">All Dietary Tags</option>
              {DIETARY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#e0a458] shrink-0 hidden sm:block" />
            <select
              aria-label="Sort dishes"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#261d19] text-sm text-[#f4ede4] focus:outline-none focus:ring-2 focus:ring-[#e0a458]/50"
            >
              <option value="popular">Sort: Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="prep">Fastest Prep Time</option>
            </select>
          </div>
        </div>

        {(query || category !== 'All' || dietary !== 'All') && (
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategoryChange('All');
                setDietary('All');
              }}
              className="inline-flex items-center gap-1.5 text-xs text-[#e0a458] hover:text-[#f4ede4] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear all filters</span>
            </button>
          </div>
        )}

        {filteredDishes.length === 0 ? (
          <div className="py-20 text-center rounded-2xl bg-[#261d19] mt-8 px-6">
            <p className="font-serif text-3xl text-[#f4ede4]">
              No dishes found. Try clearing your search.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] auto-rows-fr gap-5 sm:gap-6">
            {filteredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} eagerImage onOpen3D={(d) => setPreviewDish(d)} />
            ))}
          </div>
        )}
      </div>

      <DishPreviewModal dish={previewDish} onClose={() => setPreviewDish(null)} />
    </div>
  );
}
