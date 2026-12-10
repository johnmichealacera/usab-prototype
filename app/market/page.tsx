'use client';

import React, { useState } from 'react';
import { Search, Plus, X } from 'lucide-react';
import UserShell from '@/components/UserShell';
import { useUsab } from '@/components/UsabProvider';
import type { MarketListing } from '@/lib/types';

export default function MarketPage() {
  const { state, requestMarketExchange, createMarketListing } = useUsab();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | MarketListing['category']>('all');
  const [tab, setTab] = useState<'browse' | 'history'>('browse');
  const [selectedListing, setSelectedListing] = useState<MarketListing | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<MarketListing['category']>('glass');
  const [newPrice, setNewPrice] = useState('Free / Swap');
  const [newPickup, setNewPickup] = useState('SONHS Covered Court');
  const [newDesc, setNewDesc] = useState('');
  const [newImage, setNewImage] = useState('');

  const visibleListings = state.marketListings.filter((item) => {
    if (item.status === 'Pending Approval') return false;
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'all' || item.category === category;
    return matchSearch && matchCat;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    createMarketListing({
      title: newTitle,
      category: newCategory,
      priceLabel: newPrice,
      description: newDesc,
      pickupLocation: newPickup,
      image: newImage || undefined,
    });
    setNewTitle('');
    setNewDesc('');
    setNewImage('');
    setCreateOpen(false);
  };

  return (
    <UserShell
      title="Reusable Market"
      subtitle="Exchange clean recyclables and craft materials at SONHS"
      headerRight={
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Create Listing</span>
        </button>
      }
    >
      {/* Search, Filter, and Tabs */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm flex-1">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search
              className="w-4 h-4 text-on-surface-variant absolute left-3 top-3"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search jars, cardboard, bottles..."
              className="w-full pl-10 pr-3 py-2 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
            />
          </div>
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as 'all' | MarketListing['category'])
            }
            className="px-3 py-2 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
          >
            <option value="all">All Categories</option>
            <option value="glass">Glass</option>
            <option value="paper">Paper &amp; Cardboard</option>
            <option value="plastic">Clean Plastic</option>
            <option value="metal">Metal / Cans</option>
          </select>
        </div>

        <div
          className="inline-flex p-1 rounded-DEFAULT bg-surface-container border border-outline-variant self-start"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'browse'}
            onClick={() => setTab('browse')}
            className={`px-4 py-1.5 rounded-sm font-label text-label-md whitespace-nowrap ${
              tab === 'browse'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant'
            }`}
          >
            Browse ({visibleListings.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'history'}
            onClick={() => setTab('history')}
            className={`px-4 py-1.5 rounded-sm font-label text-label-md whitespace-nowrap ${
              tab === 'history'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant'
            }`}
          >
            My Exchanges ({state.marketExchanges.length})
          </button>
        </div>
      </section>

      {/* Listings Grid */}
      {tab === 'browse' && (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleListings.length === 0 ? (
            <div className="col-span-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-xl text-center">
              <p className="font-title text-title-md text-on-surface">No matching listings</p>
              <p className="font-body text-body-sm text-on-surface-variant mt-1">
                Try clearing your search filter or create a new listing.
              </p>
            </div>
          ) : (
            visibleListings.map((item) => (
              <article
                key={item.id}
                className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-44 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-gutter-lg flex flex-col gap-1">
                    <div className="flex items-center justify-between font-label text-label-sm">
                      <span
                        className={
                          item.status === 'Available' ? 'text-primary' : 'text-warning'
                        }
                      >
                        {item.categoryLabel} · {item.status}
                      </span>
                      <span className="font-mono text-mono-sm text-primary tabular-nums">
                        {item.priceLabel}
                      </span>
                    </div>
                    <h2 className="font-title text-title-md text-on-surface mt-1">{item.title}</h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {item.description}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant mt-1">
                      Seller: {item.sellerName} · {item.sellerSection}
                    </p>
                  </div>
                </div>
                <footer className="px-gutter-lg py-3 border-t border-outline-variant flex items-center justify-between gap-2">
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Pickup: {item.pickupLocation}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedListing(item)}
                    className={`px-3.5 py-1.5 rounded-DEFAULT font-label text-label-md transition-colors whitespace-nowrap ${
                      item.status === 'Available'
                        ? 'bg-primary text-on-primary hover:bg-success'
                        : 'border border-outline-variant text-primary hover:bg-surface-container-low'
                    }`}
                  >
                    View Listing
                  </button>
                </footer>
              </article>
            ))
          )}
        </section>
      )}

      {/* Transaction History */}
      {tab === 'history' && (
        <section>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                    Listing
                  </th>
                  <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                    Partner
                  </th>
                  <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                    Status
                  </th>
                  <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {state.marketExchanges.map((ex) => (
                  <tr key={ex.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="px-gutter-md py-3 font-title text-title-sm text-on-surface">
                      {ex.listingTitle}
                    </td>
                    <td className="px-gutter-md py-3 font-body text-body-md text-on-surface-variant">
                      {ex.partner}
                    </td>
                    <td className="px-gutter-md py-3 font-label text-label-sm">
                      <span
                        className={
                          ex.status === 'Completed' ? 'text-primary' : 'text-warning'
                        }
                      >
                        {ex.status}
                      </span>
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {ex.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Listing Detail Modal */}
      {selectedListing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 p-gutter-md">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-sm text-on-surface">
                {selectedListing.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedListing(null)}
                aria-label="Close"
                className="w-8 h-8 rounded-DEFAULT border border-outline-variant flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <img
              src={selectedListing.image}
              alt={selectedListing.title}
              className="w-full h-40 object-cover rounded-md"
              referrerPolicy="no-referrer"
            />
            <p className="font-body text-body-md text-on-surface-variant">
              {selectedListing.description}
            </p>
            <div className="flex flex-col gap-1 text-body-sm">
              <p className="text-on-surface-variant">
                Listed by {selectedListing.sellerName} ({selectedListing.sellerSection})
              </p>
              <p className="font-mono text-mono-md text-primary">{selectedListing.priceLabel}</p>
              <p className="text-on-surface-variant">Pickup: {selectedListing.pickupLocation}</p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedListing(null)}
                className="px-4 py-2 rounded-DEFAULT border border-outline-variant font-label text-label-md"
              >
                Close
              </button>
              <button
                type="button"
                disabled={selectedListing.status !== 'Available'}
                onClick={() => {
                  requestMarketExchange(selectedListing.id);
                  setSelectedListing(null);
                  setTab('history');
                }}
                className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success disabled:opacity-50"
              >
                {selectedListing.status === 'Available' ? 'Request Exchange' : 'Reserved'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Listing Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 p-gutter-md">
          <form
            onSubmit={handleCreateSubmit}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Create Market Listing
              </h3>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="Close"
                className="w-8 h-8 rounded-DEFAULT border border-outline-variant flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md">Item Title</span>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., 15 Clean Tin Cans"
                className="px-3 py-2 rounded-DEFAULT border border-outline-variant text-body-md"
              />
            </label>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Category</span>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as MarketListing['category'])}
                  className="px-3 py-2 rounded-DEFAULT border border-outline-variant text-body-md"
                >
                  <option value="glass">Glass</option>
                  <option value="paper">Paper &amp; Cardboard</option>
                  <option value="plastic">Clean Plastic</option>
                  <option value="metal">Metal / Cans</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Exchange / Price</span>
                <input
                  type="text"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="px-3 py-2 rounded-DEFAULT border border-outline-variant text-body-md"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md">Pickup Location</span>
              <input
                type="text"
                value={newPickup}
                onChange={(e) => setNewPickup(e.target.value)}
                className="px-3 py-2 rounded-DEFAULT border border-outline-variant text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md">Description</span>
              <textarea
                rows={2}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Condition, count, and suggested use..."
                className="px-3 py-2 rounded-DEFAULT border border-outline-variant text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md">Upload Photo (optional)</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (ev) => setNewImage((ev.target?.result as string) || '');
                  reader.readAsDataURL(file);
                }}
                className="text-body-sm"
              />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="px-4 py-2 rounded-DEFAULT border border-outline-variant font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success"
              >
                Publish Listing
              </button>
            </div>
          </form>
        </div>
      )}
    </UserShell>
  );
}
