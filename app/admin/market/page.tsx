'use client';

import React from 'react';
import AdminShell from '@/components/AdminShell';
import { useUsab } from '@/components/UsabProvider';
import { CheckCircle2, Trash2 } from 'lucide-react';

export default function AdminMarketPage() {
  const { state, approveMarketListing } = useUsab();

  const pendingCount = state.marketListings.filter((l) => l.status === 'Pending Approval').length;

  return (
    <AdminShell
      title="Market Moderation"
      subtitle="Approve student listings and monitor reusable waste exchanges"
      headerRight={
        <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
          {pendingCount} pending · {state.marketListings.length} total
        </span>
      }
    >
      <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
        <h2 className="font-title text-title-lg text-on-surface">
          Marketplace Listings Queue
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant font-label text-label-sm text-on-surface-variant">
                <th className="py-2.5 pr-4">Listing</th>
                <th className="py-2.5 pr-4">Category &amp; Value</th>
                <th className="py-2.5 pr-4">Seller</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-body-md">
              {state.marketListings.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-12 h-12 rounded-DEFAULT object-cover border border-outline-variant shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <p className="font-title text-title-sm text-on-surface">{item.title}</p>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          Pickup: {item.pickupLocation}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <p className="text-on-surface">{item.categoryLabel}</p>
                    <p className="font-body text-body-sm text-primary">{item.priceLabel}</p>
                  </td>
                  <td className="py-3 pr-4 text-on-surface-variant">
                    {item.sellerName} · {item.sellerSection}
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${
                        item.status === 'Pending Approval'
                          ? 'bg-warning-container text-on-warning-container'
                          : item.status === 'Available'
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      {item.status === 'Pending Approval' && (
                        <button
                          type="button"
                          onClick={() => approveMarketListing(item.id, true)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-DEFAULT bg-primary text-on-primary font-label text-label-sm hover:opacity-95"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Approve</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => approveMarketListing(item.id, false)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-DEFAULT border border-outline-variant text-error font-label text-label-sm hover:bg-error-container"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
