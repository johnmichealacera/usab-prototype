'use client';

import React, { useState } from 'react';
import AdminShell from '@/components/AdminShell';
import { useUsab } from '@/components/UsabProvider';
import type { MapPinItem } from '@/lib/types';
import { MapPin, Plus } from 'lucide-react';

export default function AdminAgihanPage() {
  const { state, addMapPin, showToast } = useUsab();
  const [title, setTitle] = useState('');
  const [shortTitle, setShortTitle] = useState('');
  const [category, setCategory] = useState<MapPinItem['category']>('recyclable');
  const [status, setStatus] = useState('Open · Mon–Fri 7:00 AM – 4:30 PM');
  const [distance, setDistance] = useState('0.5 km away');
  const [acceptsSummary, setAcceptsSummary] = useState('PET bottles, cardboard, tin cans');
  const [desc, setDesc] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) {
      showToast('Please provide a station name and description.', 'error');
      return;
    }
    const catsMap: Record<MapPinItem['category'], string[]> = {
      recyclable: ['Recyclables', 'PET Bottles', 'Paper & Cardboard'],
      biodegradable: ['Biodegradables', 'Compostables'],
      special: ['Special Waste', 'E-Waste', 'Batteries'],
    };
    addMapPin({
      title: title.trim(),
      shortTitle: shortTitle.trim() || title.trim().split(' ').slice(0, 2).join(' '),
      category,
      status: status.trim(),
      distance: distance.trim(),
      acceptsSummary: acceptsSummary.trim(),
      desc: desc.trim(),
      cats: catsMap[category],
    });
    setTitle('');
    setShortTitle('');
    setDesc('');
  };

  return (
    <AdminShell
      title="Agihan Drop Points"
      subtitle="Manage Socorro community recycling stations and campus eco-bins"
    >
      <div className="grid lg:grid-cols-3 gap-gutter-lg">
        <div className="lg:col-span-2 flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-lg text-on-surface">
            Active Drop-Off Stations ({state.mapPins.length})
          </h2>
          <div className="grid sm:grid-cols-2 gap-gutter-md">
            {state.mapPins.map((pin) => (
              <div
                key={pin.id}
                className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <h3 className="font-title text-title-md text-on-surface">{pin.title}</h3>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm capitalize shrink-0">
                    {pin.category}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">{pin.desc}</p>
                <p className="font-label text-label-sm text-on-surface">
                  Accepts: {pin.acceptsSummary}
                </p>
                <p className="font-mono text-mono-sm text-on-surface-variant mt-auto pt-2 border-t border-outline-variant">
                  {pin.status} · {pin.distance}
                </p>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleAdd}
          className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md h-fit"
        >
          <div className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" aria-hidden="true" />
            <h2 className="font-title text-title-lg text-on-surface">Add Eco-Station</h2>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pin-title" className="font-label text-label-md text-on-surface">
              Station Name
            </label>
            <input
              id="pin-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Barangay Rizal MRF"
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="pin-short" className="font-label text-label-md text-on-surface">
                Map Label
              </label>
              <input
                id="pin-short"
                type="text"
                value={shortTitle}
                onChange={(e) => setShortTitle(e.target.value)}
                placeholder="Brgy. Rizal MRF"
                className="px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="pin-cat" className="font-label text-label-md text-on-surface">
                Primary Stream
              </label>
              <select
                id="pin-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as MapPinItem['category'])}
                className="px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
              >
                <option value="recyclable">Recyclable</option>
                <option value="biodegradable">Biodegradable</option>
                <option value="special">Special Waste</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pin-hours" className="font-label text-label-md text-on-surface">
              Operating Hours
            </label>
            <input
              id="pin-hours"
              type="text"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pin-dist" className="font-label text-label-md text-on-surface">
              Distance from SONHS
            </label>
            <input
              id="pin-dist"
              type="text"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pin-accepts" className="font-label text-label-md text-on-surface">
              Accepted Materials Summary
            </label>
            <input
              id="pin-accepts"
              type="text"
              value={acceptsSummary}
              onChange={(e) => setAcceptsSummary(e.target.value)}
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pin-desc" className="font-label text-label-md text-on-surface">
              Location &amp; Drop-Off Notes
            </label>
            <textarea
              id="pin-desc"
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Landmark directions and coordinator hours..."
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
          >
            Publish to Agihan Map
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
