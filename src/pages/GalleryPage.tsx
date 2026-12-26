import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/restaurant';
import { SafeImage } from '../components/SafeImage';

const GALLERY_FILTERS = ['All', 'Food', 'Interiors', 'Kitchen Prep', 'Behind the Scenes'] as const;

export default function GalleryPage() {
  const [filter, setFilter] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
            Visual Archive
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
            Plates, Copper &amp; Rooftop Light
          </h1>
          <p className="mt-4 text-base text-[#D7C6AE] max-w-2xl leading-relaxed">
            Browse food photography, interiors, kitchen prep moments, and simulated
            short video previews. Click any frame to inspect it full screen.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10">
        <div className="flex flex-wrap gap-2 pb-8 border-b border-[#D7C6AE]/14">
          {GALLERY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={[
                'px-4 py-2 text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap',
                filter === cat
                  ? 'bg-[#A65F36] text-[#F5EFE5] font-medium'
                  : 'bg-[#191715] text-[#D7C6AE] hover:text-[#F5EFE5] border border-[#D7C6AE]/14',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className="group text-left bg-[#191715] border border-[#D7C6AE]/12 hover:border-[#C98055] transition-colors cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#100F0E]">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  containerClassName="w-full h-full"
                  className="transition-transform duration-500 group-hover:scale-[1.04]"
                />
                {item.type === 'video' && (
                  <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[#100F0E]/85 border border-[#F5EFE5]/60 flex items-center justify-center text-[#F5EFE5]">
                      <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-[#A69A8A]">
                  {item.category}
                  <span aria-hidden="true"> · </span>
                  {item.type === 'video' ? `Simulated Reel (${item.duration})` : 'Photography'}
                </p>
                <h2 className="font-serif text-2xl text-[#F5EFE5] mt-1.5 group-hover:text-[#C98055] transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-[#D7C6AE]/80 mt-2 line-clamp-2">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox & Video Preview Modal */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="fixed inset-0 bg-black/85"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-4xl bg-[#191715] border border-[#D7C6AE]/20 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 z-20 w-10 h-10 bg-[#100F0E]/85 text-[#F5EFE5] hover:text-[#C98055] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] bg-[#100F0E]">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  containerClassName="w-full h-full"
                />
                {activeItem.type === 'video' && (
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 to-transparent flex items-center justify-between text-xs text-[#F5EFE5]">
                    <span className="inline-flex items-center gap-2">
                      <Play className="w-3.5 h-3.5 text-[#C98055]" fill="currentColor" />
                      Simulated Video Preview ({activeItem.duration}) — Static poster shown in demo mode
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs tracking-[0.16em] uppercase text-[#C98055]">
                  {activeItem.category}
                </p>
                <h2 className="font-serif text-3xl text-[#F5EFE5] mt-1">
                  {activeItem.title}
                </h2>
                <p className="text-sm text-[#D7C6AE] mt-2 leading-relaxed">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
