'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import UserShell from '@/components/UserShell';
import { useUsab } from '@/components/UsabProvider';
import type { DuyogCampaign } from '@/lib/types';

export default function DuyogPage() {
  const { state, pledgeDuyog } = useUsab();
  const [detailCampaign, setDetailCampaign] = useState<DuyogCampaign | null>(null);

  const featured = state.duyogCampaigns.find((c) => c.featured) || state.duyogCampaigns[0];
  const others = state.duyogCampaigns.filter((c) => c.id !== featured?.id);

  return (
    <UserShell
      title="Duyog sa Pag-usab"
      subtitle="Community initiatives, volunteer drives & Socorro partnerships"
    >
      {/* Featured Initiative */}
      {featured && (
        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <img
            src={featured.image || '/images/mangrove-nursery.jpg'}
            alt={featured.title}
            className="lg:col-span-5 w-full h-64 lg:h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="lg:col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-primary">{featured.tag}</span>
              <h2 className="font-headline text-headline-md text-on-surface">{featured.title}</h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {featured.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-2 border-t border-outline-variant">
              <span className="font-mono text-mono-sm text-primary tabular-nums">
                {featured.pledged} / {featured.goal} {featured.unitLabel}
              </span>
              <button
                type="button"
                onClick={() => pledgeDuyog(featured.id)}
                className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success transition-colors whitespace-nowrap"
              >
                {featured.joined ? 'Pledged & Joined' : 'Volunteer Now'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Initiatives & Partnerships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {others.map((camp) => (
          <article
            key={camp.id}
            className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-primary">{camp.tag}</span>
              <h3 className="font-title text-title-lg text-on-surface">{camp.title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{camp.description}</p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline-variant">
              <span className="font-body text-body-sm text-on-surface-variant">
                {camp.lead} · {camp.pledged}/{camp.goal} {camp.unitLabel}
              </span>
              <button
                type="button"
                onClick={() => setDetailCampaign(camp)}
                className="px-3.5 py-1.5 rounded-DEFAULT border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-low transition-colors whitespace-nowrap"
              >
                {camp.tag === 'School Drive' ? 'Contribute' : 'View Details'}
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Campaign Detail / Contribute Modal */}
      {detailCampaign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 p-gutter-md">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-sm text-on-surface">
                {detailCampaign.title}
              </h3>
              <button
                type="button"
                onClick={() => setDetailCampaign(null)}
                aria-label="Close"
                className="w-8 h-8 rounded-DEFAULT border border-outline-variant flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              {detailCampaign.description}
            </p>
            <div className="p-3 rounded-md bg-surface-container-low border border-outline-variant text-body-sm">
              <p className="font-title text-title-sm text-on-surface">
                Lead / Schedule: {detailCampaign.lead}
              </p>
              <p className="font-mono text-mono-sm text-primary mt-1 tabular-nums">
                Progress: {detailCampaign.pledged} / {detailCampaign.goal} {detailCampaign.unitLabel}
              </p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDetailCampaign(null)}
                className="px-4 py-2 rounded-DEFAULT border border-outline-variant font-label text-label-md"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  pledgeDuyog(detailCampaign.id);
                  setDetailCampaign(null);
                }}
                className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success"
              >
                Pledge Participation
              </button>
            </div>
          </div>
        </div>
      )}
    </UserShell>
  );
}
