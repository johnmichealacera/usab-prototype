'use client';

import React, { useState } from 'react';
import AdminShell from '@/components/AdminShell';
import { useUsab } from '@/components/UsabProvider';
import { HeartHandshake, Plus } from 'lucide-react';

export default function AdminDuyogPage() {
  const { state, addDuyogCampaign, showToast } = useUsab();
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('School Drive');
  const [lead, setLead] = useState('Ms. Elena Cruz · SONHS Eco-Club');
  const [goal, setGoal] = useState(50);
  const [unitLabel, setUnitLabel] = useState('volunteers');
  const [description, setDescription] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      showToast('Please enter a campaign title and description.', 'error');
      return;
    }
    addDuyogCampaign({
      title: title.trim(),
      tag: tag.trim() || 'Community Drive',
      lead: lead.trim(),
      goal: Number(goal) || 40,
      unitLabel: unitLabel.trim() || 'volunteers',
      description: description.trim(),
      image: '/images/mangrove-nursery.jpg',
    });
    setTitle('');
    setDescription('');
  };

  return (
    <AdminShell
      title="Duyog Campaigns"
      subtitle="Coordinate volunteer cleanups, nursery drives, and school supply pledges"
    >
      <div className="grid lg:grid-cols-3 gap-gutter-lg">
        <div className="lg:col-span-2 flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-lg text-on-surface">
            Active Duyog sa Pag-usab Drives ({state.duyogCampaigns.length})
          </h2>
          <div className="flex flex-col gap-gutter-md">
            {state.duyogCampaigns.map((camp) => {
              const pct = Math.min(100, Math.round((camp.pledged / camp.goal) * 100));
              return (
                <div
                  key={camp.id}
                  className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm mb-1.5">
                        {camp.tag}
                      </span>
                      <h3 className="font-title text-title-md text-on-surface">{camp.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                        Lead: {camp.lead}
                      </p>
                    </div>
                    <HeartHandshake className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {camp.description}
                  </p>
                  <div className="mt-1">
                    <div className="flex justify-between font-body text-body-sm mb-1 tabular-nums">
                      <span>
                        {camp.pledged} / {camp.goal} {camp.unitLabel}
                      </span>
                      <span className="font-mono text-primary">{pct}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={handleCreate}
          className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md h-fit"
        >
          <div className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" aria-hidden="true" />
            <h2 className="font-title text-title-lg text-on-surface">Launch Campaign</h2>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="duyog-title" className="font-label text-label-md text-on-surface">
              Campaign Title
            </label>
            <input
              id="duyog-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Socorro Mangrove Seedling Drive"
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="duyog-tag" className="font-label text-label-md text-on-surface">
              Campaign Tag
            </label>
            <input
              id="duyog-tag"
              type="text"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="duyog-lead" className="font-label text-label-md text-on-surface">
              Coordinator / Organizer
            </label>
            <input
              id="duyog-lead"
              type="text"
              value={lead}
              onChange={(e) => setLead(e.target.value)}
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="duyog-goal" className="font-label text-label-md text-on-surface">
                Target Goal
              </label>
              <input
                id="duyog-goal"
                type="number"
                min={5}
                value={goal}
                onChange={(e) => setGoal(Number(e.target.value))}
                className="px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-mono text-mono-md text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="duyog-unit" className="font-label text-label-md text-on-surface">
                Unit Label
              </label>
              <input
                id="duyog-unit"
                type="text"
                value={unitLabel}
                onChange={(e) => setUnitLabel(e.target.value)}
                className="px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="duyog-desc" className="font-label text-label-md text-on-surface">
              Details &amp; Schedule
            </label>
            <textarea
              id="duyog-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe meeting time, needed tools, and impact goals..."
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
          >
            Publish Campaign
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
