import React, { useEffect, useState } from 'react';
import { Clock, Check, RotateCcw, Pause, Play, Thermometer } from 'lucide-react';
import { INITIAL_KITCHEN_STATIONS } from '../data/restaurant';
import { KitchenStation } from '../types';
import { formatCountdown } from '../utils/format';
import { SafeImage } from '../components/SafeImage';

export default function ShelfLabPage() {
  const [stations, setStations] = useState<KitchenStation[]>(INITIAL_KITCHEN_STATIONS);
  const [isRunning, setIsRunning] = useState(true);
  const [activeId, setActiveId] = useState<string>(INITIAL_KITCHEN_STATIONS[0].id);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setStations((prev) =>
        prev.map((s) => ({
          ...s,
          remainingSeconds: s.remainingSeconds > 0 ? s.remainingSeconds - 1 : s.totalSeconds,
        }))
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const toggleCheck = (stationId: string, checkIndex: number) => {
    setStations((prev) =>
      prev.map((s) => {
        if (s.id !== stationId) return s;
        return {
          ...s,
          qualityChecks: s.qualityChecks.map((qc, idx) =>
            idx === checkIndex ? { ...qc, verified: !qc.verified } : qc
          ),
        };
      })
    );
  };

  const resetTimers = () => {
    setStations(INITIAL_KITCHEN_STATIONS);
  };

  const activeStation = stations.find((s) => s.id === activeId) ?? stations[0];

  return (
    <div className="bg-[#100F0E] min-h-screen pb-24">
      <section className="bg-[#191715] border-b border-[#D7C6AE]/14 py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C98055] mb-3">
              Simulated Demo Dashboard
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE5]">
              Live Shelf &amp; Kitchen Lab
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#D7C6AE] max-w-2xl leading-relaxed">
              A transparent look at our five daily scratch stations—dough proofing,
              marination, spice roasting, fresh sauces, and 18-hour cold brew. All
              timers, temperatures, and quality checks below are simulated demo data.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsRunning((r) => !r)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#A65F36] text-[#F5EFE5] hover:bg-[#C98055] transition-colors cursor-pointer"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isRunning ? 'Pause Demo Timers' : 'Resume Demo Timers'}</span>
            </button>
            <button
              type="button"
              onClick={resetTimers}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs border border-[#D7C6AE]/25 text-[#D7C6AE] hover:text-[#F5EFE5] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Cycle</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 space-y-14">
        {/* Featured Station Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch bg-[#191715] border border-[#D7C6AE]/14 p-6 sm:p-8">
          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto min-h-[260px] overflow-hidden bg-[#100F0E]">
            <SafeImage
              src={activeStation.image}
              alt={activeStation.name}
              containerClassName="w-full h-full"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#A69A8A]">
                <span className="font-mono text-[#C98055]">{activeStation.batchCode}</span>
                <span aria-hidden="true">·</span>
                <span>{activeStation.freshnessStatus}</span>
                <span aria-hidden="true">·</span>
                <span>Lead: {activeStation.chefLead}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE5] mt-2">
                {activeStation.name}
              </h2>
              <p className="mt-2 text-sm text-[#D7C6AE] leading-relaxed">
                {activeStation.activity}. {activeStation.notes}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#D7C6AE]/14 py-5">
              <div>
                <p className="text-xs text-[#A69A8A] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C98055]" />
                  <span>Next Rotation (Demo)</span>
                </p>
                <p className="font-mono text-2xl text-[#F5EFE5] tabular-nums mt-1">
                  {formatCountdown(activeStation.remainingSeconds)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A69A8A] flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-[#C98055]" />
                  <span>Hold Temp (Demo)</span>
                </p>
                <p className="font-mono text-lg text-[#F5EFE5] mt-1.5">
                  {activeStation.temperature}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A69A8A]">Freshness Indicator</p>
                <p className="font-mono text-2xl text-[#C98055] tabular-nums mt-1">
                  {activeStation.freshnessScore}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#C98055] mb-3">
                Simulated Quality Checks (Click to Toggle)
              </p>
              <div className="space-y-2">
                {activeStation.qualityChecks.map((qc, idx) => (
                  <button
                    key={qc.label}
                    type="button"
                    onClick={() => toggleCheck(activeStation.id, idx)}
                    className="w-full flex items-center justify-between px-4 py-2.5 bg-[#100F0E] border border-[#D7C6AE]/14 hover:border-[#C98055] text-left text-sm transition-colors cursor-pointer"
                  >
                    <span className={qc.verified ? 'text-[#F5EFE5]' : 'text-[#A69A8A]'}>
                      {qc.label}
                    </span>
                    <span
                      className={[
                        'inline-flex items-center gap-1.5 text-xs',
                        qc.verified ? 'text-[#C98055]' : 'text-[#8F8476]',
                      ].join(' ')}
                    >
                      {qc.verified && <Check className="w-3.5 h-3.5" />}
                      <span>{qc.verified ? 'Checked' : 'Pending'}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* All 5 Station Cards */}
        <div>
          <h2 className="font-serif text-2xl text-[#F5EFE5] mb-6">
            All Prep Stations (Select a Card to Inspect)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stations.map((station) => {
              const progressPct = Math.round(
                ((station.totalSeconds - station.remainingSeconds) / station.totalSeconds) * 100
              );
              const selected = station.id === activeId;
              const verifiedCount = station.qualityChecks.filter((c) => c.verified).length;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => setActiveId(station.id)}
                  className={[
                    'text-left p-6 border transition-colors cursor-pointer flex flex-col h-full',
                    selected
                      ? 'bg-[#191715] border-[#C98055]'
                      : 'bg-[#141210] border-[#D7C6AE]/14 hover:border-[#D7C6AE]/40',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between text-xs text-[#A69A8A]">
                    <span className="font-mono">{station.batchCode}</span>
                    <span>{station.freshnessStatus}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#F5EFE5] mt-2">
                    {station.name}
                  </h3>
                  <p className="text-sm text-[#D7C6AE]/85 mt-1.5 leading-relaxed">
                    {station.activity}
                  </p>

                  {/* Cycle progress bar */}
                  <div className="mt-5 w-full h-1.5 bg-[#100F0E] overflow-hidden">
                    <div
                      className="h-full bg-[#C98055] transition-all duration-700"
                      style={{ width: `${Math.max(4, progressPct)}%` }}
                    />
                  </div>

                  <div className="mt-auto pt-4 flex items-center justify-between text-xs">
                    <span className="font-mono tabular-nums text-[#F5EFE5]">
                      {formatCountdown(station.remainingSeconds)}
                    </span>
                    <span className="text-[#A69A8A] tabular-nums">
                      {verifiedCount}/{station.qualityChecks.length} checks verified
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
