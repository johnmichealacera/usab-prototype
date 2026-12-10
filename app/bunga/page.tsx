'use client';

import React from 'react';
import {
  Star,
  TrendingUp,
  Users,
  Utensils,
  Recycle,
  Droplets,
} from 'lucide-react';
import UserShell from '@/components/UserShell';
import { useUsab } from '@/components/UsabProvider';

export default function BungaPage() {
  const { state, redeemReward } = useUsab();

  return (
    <UserShell
      title="Bunga Rewards"
      subtitle="Points earned from verified eco-actions at SONHS"
      headerRight={
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-container text-on-accent-container font-label text-label-md">
          <Star className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono tabular-nums">{state.bungaBalance} Bunga pts</span>
        </div>
      }
    >
      {/* Points Summary Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
        <article className="h-full bg-primary text-on-primary rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-primary/85">Current Balance</span>
            <span className="w-9 h-9 rounded-md bg-accent text-on-accent flex items-center justify-center">
              <Star className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <div>
            <p className="font-headline text-display-lg tabular-nums">{state.bungaBalance} pts</p>
            <p className="font-body text-body-sm text-on-primary/85 mt-1">
              Ready for campus canteen &amp; supply rewards
            </p>
          </div>
        </article>

        <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Total Earned This Semester
            </span>
            <span className="w-9 h-9 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center">
              <TrendingUp className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <div>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums">
              {state.bungaEarnedSemester} pts
            </p>
            <p className="font-body text-body-sm text-primary mt-1 tabular-nums">
              {state.bungaRedeemedTotal} pts redeemed so far
            </p>
          </div>
        </article>

        <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Grade 10 Community Milestone
            </span>
            <span className="w-9 h-9 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
              <Users className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <div>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums">
              3,420 pts
            </p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Shared goal: 4,000 pts for Narra Herb Garden
            </p>
          </div>
        </article>
      </section>

      {/* Available Rewards & Badges Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
        {/* Available Rewards (2 cols) */}
        <section className="lg:col-span-2 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-on-surface">
            Available Rewards at SONHS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
            {state.rewards.map((rew) => (
              <article
                key={rew.id}
                className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between"
              >
                {rew.image ? (
                  <div>
                    <img
                      src={rew.image}
                      alt={rew.name}
                      className="w-full h-40 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-gutter-md flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-mono-sm text-primary tabular-nums">
                          {rew.cost} pts
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                          {rew.stock} left
                        </span>
                      </div>
                      <h3 className="font-title text-title-md text-on-surface mt-1">{rew.name}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant text-balance">
                        {rew.description}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-gutter-md flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center">
                        <Utensils className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-mono-sm text-primary tabular-nums">
                        {rew.cost} pts · {rew.stock} left
                      </span>
                    </div>
                    <h3 className="font-title text-title-md text-on-surface">{rew.name}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {rew.description}
                    </p>
                  </div>
                )}
                <footer className="p-gutter-md pt-0">
                  <button
                    type="button"
                    disabled={rew.stock <= 0}
                    onClick={() => redeemReward(rew.id)}
                    className="w-full py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success disabled:opacity-50 transition-colors"
                  >
                    {rew.stock > 0 ? 'Redeem Reward' : 'Out of Stock'}
                  </button>
                </footer>
              </article>
            ))}
          </div>

          {/* Transaction History */}
          <div className="flex flex-col gap-gutter-sm mt-2">
            <h2 className="font-headline text-headline-sm text-on-surface">
              Reward Transaction History
            </h2>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant">
                    <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                      Description
                    </th>
                    <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                      Date
                    </th>
                    <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant text-right">
                      Points
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {state.transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-gutter-md py-3 font-body text-body-md text-on-surface">
                        {tx.description}
                      </td>
                      <td className="px-gutter-md py-3 font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {tx.date}
                      </td>
                      <td
                        className={`px-gutter-md py-3 font-mono text-mono-md text-right tabular-nums ${
                          tx.points >= 0 ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        {tx.points >= 0 ? `+${tx.points}` : tx.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Right Column: Badges & Friendly Section Recognition */}
        <section className="flex flex-col gap-gutter-lg">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-md text-on-surface">Earned Badges</h2>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-3 p-2.5 rounded-md bg-surface-container-low">
                <span className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <Recycle className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-title text-title-sm text-on-surface">Segregation Starter</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    10+ verified Pag-ila scans
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2.5 rounded-md bg-surface-container-low">
                <span className="w-9 h-9 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                  <Droplets className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-title text-title-sm text-on-surface">Tumbler Champion</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Plastic-free canteen streak
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div>
              <h2 className="font-title text-title-md text-on-surface">
                Top Participating Sections
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Collaborative class impact at SONHS
              </p>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between p-2.5 rounded-md bg-primary-container/35">
                <span className="font-title text-title-sm text-on-surface">Grade 10 · Narra</span>
                <span className="font-mono text-mono-sm text-primary tabular-nums">3,420 pts</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-md bg-surface-container-low">
                <span className="font-title text-title-sm text-on-surface">Grade 11 · Molave</span>
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  3,180 pts
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-md bg-surface-container-low">
                <span className="font-title text-title-sm text-on-surface">Grade 9 · Acacia</span>
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  2,890 pts
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </UserShell>
  );
}
