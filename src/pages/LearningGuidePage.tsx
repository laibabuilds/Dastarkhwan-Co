import React, { useState } from 'react';
import { LEARNING_TOPICS } from '../data/restaurant';

export default function LearningGuidePage() {
  const [selectedId, setSelectedId] = useState(LEARNING_TOPICS[0].id);
  const active = LEARNING_TOPICS.find((t) => t.id === selectedId) ?? LEARNING_TOPICS[0];

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
            Beginner-Friendly Documentation
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
            How This Website Works
          </h1>
          <p className="mt-4 text-base text-[#D7C6AE] max-w-2xl leading-relaxed">
            New to frontend development? Choose any of the 12 topics below to read a
            plain-English explanation, a real-world restaurant analogy, a tiny code
            example, and where that idea lives in this project.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Sidebar Index */}
        <nav aria-label="Learning guide chapters" className="lg:col-span-4 divide-y divide-[#D7C6AE]/12 border-y border-[#D7C6AE]/12">
          {LEARNING_TOPICS.map((topic) => {
            const isSelected = topic.id === selectedId;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedId(topic.id)}
                className={[
                  'w-full py-3.5 px-3 text-left flex items-center gap-3 transition-colors cursor-pointer',
                  isSelected
                    ? 'bg-[#191715] text-[#F5EFE5]'
                    : 'text-[#D7C6AE] hover:text-[#F5EFE5] hover:bg-[#191715]/50',
                ].join(' ')}
              >
                <span className="font-mono text-xs text-[#C98055] shrink-0">
                  {topic.number}
                </span>
                <span className="text-sm font-medium">{topic.title}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Lesson Panel */}
        <article className="lg:col-span-8 bg-[#191715] border border-[#D7C6AE]/16 p-7 sm:p-10 space-y-7">
          <div>
            <p className="font-mono text-xs text-[#C98055]">
              Lesson {active.number} of {LEARNING_TOPICS.length} · Key Term: {active.term}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE5] mt-2">
              {active.title}
            </h2>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#C98055]">
              Simple Explanation
            </h3>
            <p className="text-base text-[#F5EFE5]/90 leading-relaxed">
              {active.plainExplanation}
            </p>
          </div>

          <div className="border-t border-[#D7C6AE]/14 pt-6 space-y-2">
            <h3 className="text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#C98055]">
              Restaurant Analogy
            </h3>
            <p className="text-[#D7C6AE] leading-relaxed italic font-serif text-xl">
              “{active.analogy}”
            </p>
          </div>

          <div className="border-t border-[#D7C6AE]/14 pt-6 space-y-3">
            <h3 className="text-xs font-sans font-semibold tracking-[0.16em] uppercase text-[#C98055]">
              Tiny Code Example
            </h3>
            <pre className="bg-[#100F0E] border border-[#D7C6AE]/16 p-4 text-xs sm:text-sm font-mono text-[#F5EFE5] overflow-x-auto leading-relaxed">
              <code>{active.codeSnippet}</code>
            </pre>
          </div>

          <div className="border-t border-[#D7C6AE]/14 pt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A69A8A]">
            <span>
              <strong className="text-[#D7C6AE]">Where to inspect in this app:</strong>{' '}
              {active.whereInApp}
            </span>
          </div>
        </article>
      </div>
    </div>
  );
}
