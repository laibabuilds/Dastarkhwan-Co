import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_IMAGES } from '../data/images';
import { CHEFS, HERITAGE_MILESTONES } from '../data/restaurant';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

const STANDARDS = [
  {
    number: '01',
    title: 'Whole-Spice Provenance',
    detail: 'Green cardamom, Kashmiri saffron, cumin, and coriander seeds arrive whole and are dry-roasted daily in copper pans.',
  },
  {
    number: '02',
    title: 'Small-Batch Daily Butcher',
    detail: 'Beef, goat, and free-range chicken are minced and trimmed fresh every morning—never frozen or mechanically emulsified.',
  },
  {
    number: '03',
    title: 'Cold-Chain & Color-Coded Prep',
    detail: 'Dedicated stainless stations separate raw marinades, dairy sauces, vegetarian cookware, and live ember grilling.',
  },
  {
    number: '04',
    title: 'Zero Artificial Dyes or Premixes',
    detail: 'Kashmiri chai achieves its blush hue strictly through slow aeration and real leaves. Every reduction begins with fresh tomatoes and bone broth.',
  },
];

export default function StoryPage() {
  return (
    <div className="bg-[#100F0E] min-h-screen">
      {/* Editorial Hero */}
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
              Our Story · Since 1988
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F5EFE5] leading-[1.06]">
              Born from a Family Dastarkhwan in Old Lahore
            </h1>
            <p className="mt-6 text-base text-[#D7C6AE] leading-relaxed">
              In Lahore, hospitality is never quiet formality—it is warm bread torn by
              hand, tea poured twice without asking, and copper pots brought straight
              from the fire to people you love. Dastarkhwan &amp; Co. honors that living
              culture while welcoming the energy of a contemporary kitchen.
            </p>
          </div>
          <div className="lg:col-span-6 aspect-[4/3] overflow-hidden bg-[#100F0E]">
            <SafeImage
              src={BRAND_IMAGES.biryani}
              alt="Steaming royal saffron dum biryani in traditional dark brass vessel"
              containerClassName="w-full h-full"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Cream Heritage Timeline */}
      <section className="bg-[#F5EFE5] text-[#191715] py-20 sm:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <SectionHeader
            tone="light"
            eyebrow="Timeline"
            title="Four Chapters of Fire & Hospitality"
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HERITAGE_MILESTONES.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.05}>
                <div className="border-t border-[#191715]/25 pt-5">
                  <p className="font-mono text-2xl font-medium text-[#A65F36] tabular-nums">
                    {m.year}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#191715] mt-2">
                    {m.title}
                  </h3>
                  <p className="text-sm text-[#554B41] mt-2.5 leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen People / Chefs */}
      <section className="bg-[#100F0E] py-20 sm:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <SectionHeader
            eyebrow="Culinary Leadership"
            title="The Hands Behind the Hearth"
            description="Three disciplines working side by side: traditional copper karahi masters, modern grill craft, and botanical beverage brewing."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {CHEFS.map((chef) => (
              <article key={chef.name} className="pt-6 border-t border-[#D7C6AE]/18 space-y-3">
                <p className="text-xs tracking-[0.16em] uppercase text-[#C98055]">
                  {chef.role}
                </p>
                <h3 className="font-serif text-3xl font-semibold text-[#F5EFE5]">
                  {chef.name}
                </h3>
                <p className="text-xs text-[#A69A8A]">{chef.experience}</p>
                <p className="text-sm text-[#D7C6AE] leading-relaxed pt-2">{chef.bio}</p>
                <p className="text-xs text-[#C98055] pt-2">
                  Signature Focus: {chef.specialty}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredient & Hygiene Standards */}
      <section className="bg-[#191715] border-t border-[#D7C6AE]/14 py-20 sm:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <SectionHeader
            eyebrow="Standards & Hygiene"
            title="What We Never Compromise"
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
            {STANDARDS.map((st) => (
              <div key={st.number} className="border-t border-[#D7C6AE]/16 pt-6">
                <span className="font-mono text-xs text-[#C98055]">{st.number}</span>
                <h3 className="font-serif text-2xl font-semibold text-[#F5EFE5] mt-2">
                  {st.title}
                </h3>
                <p className="text-sm text-[#D7C6AE] mt-2 leading-relaxed">{st.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 pt-8 border-t border-[#D7C6AE]/14 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#D7C6AE]">
              Curious how we monitor prep times and freshness daily?
            </p>
            <Link
              to="/shelf-lab"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors"
            >
              <span>Visit the Live Kitchen Lab</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
