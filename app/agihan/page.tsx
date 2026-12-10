'use client';

import React, { useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import UserShell from '@/components/UserShell';
import { useUsab } from '@/components/UsabProvider';
import type { MapPinItem } from '@/lib/types';

export default function AgihanPage() {
  const { state } = useUsab();
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState<'all' | MapPinItem['category']>('all');
  const [selectedId, setSelectedId] = useState<string>(state.mapPins[0]?.id || 'pin-0');

  const filteredPins = state.mapPins.filter((pin) => {
    const okQ =
      pin.title.toLowerCase().includes(search.toLowerCase()) ||
      pin.acceptsSummary.toLowerCase().includes(search.toLowerCase());
    const okC = cat === 'all' || pin.category === cat;
    return okQ && okC;
  });

  const activePin =
    state.mapPins.find((p) => p.id === selectedId) || filteredPins[0] || state.mapPins[0];

  return (
    <UserShell
      title="Agihan Community Map"
      subtitle="Locate SONHS segregation bins, e-waste drop boxes & Socorro MRFs"
    >
      {/* Search & Category Filter */}
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search
            className="w-4 h-4 text-on-surface-variant absolute left-3 top-3"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search bin or barangay..."
            className="w-full pl-10 pr-3 py-2 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
          />
        </div>
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value as 'all' | MapPinItem['category'])}
          className="px-3 py-2 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
        >
          <option value="all">All Drop Points</option>
          <option value="recyclable">Recyclable</option>
          <option value="biodegradable">Biodegradable</option>
          <option value="special">Special / E-Waste</option>
        </select>
      </div>

      {/* Map + Location List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Interactive Socorro Map Canvas */}
        <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden">
          <div className="relative bg-surface-container p-gutter-lg min-h-[380px] flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between z-10">
              <span className="px-3 py-1 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-on-surface">
                Socorro, Surigao del Norte
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                9.6214° N, 125.9678° E
              </span>
            </div>

            {/* Interactive Bucas Grande / Socorro Island Map */}
            <div className="relative w-full">
              <svg
                viewBox="0 0 600 260"
                className="w-full h-56"
                aria-label="Socorro Island Drop-off Map"
              >
                <path
                  d="M60,170 Q110,60 250,50 Q410,35 520,110 Q560,170 480,220 Q320,245 150,225 Q70,210 60,170 Z"
                  fill="#C4FFCC"
                  stroke="#166534"
                  strokeWidth="2"
                />
                <path
                  d="M180,130 Q280,105 445,145"
                  fill="none"
                  stroke="#6C766C"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                {state.mapPins.map((pin, idx) => {
                  const isSel = activePin?.id === pin.id;
                  return (
                    <g
                      key={pin.id}
                      onClick={() => setSelectedId(pin.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={isSel ? 14 : 10}
                        fill={isSel ? '#166534' : '#FFFFFF'}
                        stroke="#166534"
                        strokeWidth="2.5"
                      />
                      <text
                        x={pin.x}
                        y={pin.y + 4}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill={isSel ? '#FFFFFF' : '#166534'}
                      >
                        {idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Pin Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm z-10">
              {state.mapPins.map((pin, idx) => {
                const isSel = activePin?.id === pin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setSelectedId(pin.id)}
                    className={`p-2.5 rounded-DEFAULT border text-left transition-colors ${
                      isSel
                        ? 'bg-primary-container/40 border-primary'
                        : 'bg-surface-container-lowest border-outline-variant hover:bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-1 text-primary font-label text-label-sm">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Pin {idx + 1}</span>
                    </div>
                    <p className="font-title text-title-sm text-on-surface truncate mt-0.5">
                      {pin.shortTitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Pin Detail Panel */}
          {activePin && (
            <div className="p-gutter-lg border-t border-outline-variant flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-headline text-headline-sm text-on-surface">
                  {activePin.title}
                </h2>
                <span className="font-label text-label-sm text-primary">
                  {activePin.status}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">{activePin.desc}</p>
              <p className="font-body text-body-sm text-on-surface-variant pt-1">
                Accepted materials: {activePin.cats.join(' · ')}
              </p>
            </div>
          )}
        </section>

        {/* Location Cards List */}
        <section className="lg:col-span-5 flex flex-col gap-gutter-md">
          {filteredPins.map((pin) => {
            const isSel = activePin?.id === pin.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedId(pin.id)}
                className={`text-left bg-surface-container-lowest border rounded-lg p-gutter-md flex flex-col gap-1 transition-colors ${
                  isSel
                    ? 'border-primary bg-primary-container/15'
                    : 'border-outline-variant hover:bg-surface-container-low'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <h3 className="font-title text-title-md text-on-surface">{pin.title}</h3>
                  <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0">
                    {pin.distance}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Accepts: {pin.acceptsSummary}
                </p>
              </button>
            );
          })}
        </section>
      </div>
    </UserShell>
  );
}
