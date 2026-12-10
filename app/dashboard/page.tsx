'use client';

import React from 'react';
import Link from 'next/link';
import {
  Camera,
  Star,
  Recycle,
  GraduationCap,
  ArrowRight,
  Megaphone,
  Droplets,
  Sprout,
  Lock,
} from 'lucide-react';
import UserShell from '@/components/UserShell';
import { useUsab } from '@/components/UsabProvider';

export default function UserDashboardPage() {
  const { state, currentUser } = useUsab();
  const firstName = currentUser.name.split(' ')[0];

  return (
    <UserShell
      title="Dashboard"
      subtitle="Track your environmental impact in Socorro"
      headerRight={
        <Link
          href="/bunga"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-container text-on-accent-container font-label text-label-md hover:opacity-90 transition-opacity"
        >
          <Star className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono tabular-nums">{state.bungaBalance} Bunga pts</span>
        </Link>
      }
    >
      {/* Welcome & Quick Action Banner */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
        <div className="flex items-start sm:items-center gap-gutter-md">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-14 h-14 rounded-full object-cover border-2 border-primary-container shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-headline text-headline-md text-on-surface">
                Maayong adlaw, {firstName}!
              </h2>
              <span className="font-label text-label-sm text-primary">
                · {currentUser.streakDays}-Day Eco Streak
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              You have diverted{' '}
              <span className="font-mono text-on-surface tabular-nums">
                {currentUser.wasteDivertedKg.toFixed(1)} kg
              </span>{' '}
              of recyclables this semester. Scan an item with Pag-ila or upload proof for your active Uswag challenge.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
          <Link
            href="/pag-ila"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:bg-success transition-colors whitespace-nowrap"
          >
            <Camera className="w-4 h-4" aria-hidden="true" />
            <span>Scan with Pag-ila</span>
          </Link>
          <Link
            href="/uswag"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-primary font-label text-label-lg hover:bg-surface-container-low transition-colors whitespace-nowrap"
          >
            <span>View Challenges</span>
          </Link>
        </div>
      </section>

      {/* Key Environmental Statistics */}
      <section
        aria-label="Environmental Activity Statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
      >
        <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <header className="flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 className="font-title text-title-sm text-on-surface-variant">Bunga Balance</h3>
              <p className="font-body text-body-sm text-on-surface-variant">Available to redeem</p>
            </div>
            <span className="w-9 h-9 rounded-md bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
              <Star className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums">
              {state.bungaBalance} pts
            </p>
            <p className="font-body text-body-sm text-primary mt-1">+85 pts earned this week</p>
          </div>
        </article>

        <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <header className="flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 className="font-title text-title-sm text-on-surface-variant">Waste Diverted</h3>
              <p className="font-body text-body-sm text-on-surface-variant">Verified campus logs</p>
            </div>
            <span className="w-9 h-9 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
              <Recycle className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums">
              {currentUser.wasteDivertedKg.toFixed(1)} kg
            </p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              64% PET &amp; aluminum
            </p>
          </div>
        </article>

        <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <header className="flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 className="font-title text-title-sm text-on-surface-variant">Pag-ila Scans</h3>
              <p className="font-body text-body-sm text-on-surface-variant">AI-guided sorting</p>
            </div>
            <span className="w-9 h-9 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <Camera className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums">
              {10 + state.scanHistory.length} items
            </p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              100% properly sorted
            </p>
          </div>
        </article>

        <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <header className="flex items-start justify-between gap-gutter-sm">
            <div>
              <h3 className="font-title text-title-sm text-on-surface-variant">SONHS Impact</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                School-wide diversion
              </p>
            </div>
            <span className="w-9 h-9 rounded-md bg-surface-container text-on-surface flex items-center justify-center shrink-0">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums">612.8 kg</p>
            <p className="font-body text-body-sm text-primary mt-1">318 active students</p>
          </div>
        </article>
      </section>

      {/* Main Two-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 flex flex-col gap-gutter-lg">
          {/* Available Uswag Challenges */}
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Available Uswag Challenges
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Join a campus or community action to earn Bunga points.
                </p>
              </div>
              <Link
                href="/uswag"
                className="font-label text-label-md text-primary hover:underline shrink-0"
              >
                See all challenges
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
              {state.challenges.slice(0, 2).map((ch) => (
                <article
                  key={ch.id}
                  className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={ch.image}
                      alt={ch.title}
                      className="w-full h-40 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-gutter-md flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-2 font-label text-label-sm">
                        <span className="capitalize text-primary">{ch.category}</span>
                        <span className="font-mono text-primary tabular-nums">
                          +{ch.points} Bunga
                        </span>
                      </div>
                      <h3 className="font-title text-title-md text-on-surface mt-1">{ch.title}</h3>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {ch.description}
                      </p>
                    </div>
                  </div>
                  <footer className="px-gutter-md py-3 border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {ch.joinedCount} joined · {ch.deadlineLabel}
                    </span>
                    <Link
                      href="/uswag"
                      className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success transition-colors whitespace-nowrap"
                    >
                      {ch.actionLabel}
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          </section>

          {/* Recent Activity Table */}
          <section className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-on-surface">Recent Activity</h2>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant">
                    <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                      Activity
                    </th>
                    <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                      Status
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
                  {state.transactions.slice(0, 4).map((tx) => (
                    <tr key={tx.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-gutter-md py-3 font-body text-body-md text-on-surface">
                        {tx.description}
                      </td>
                      <td className="px-gutter-md py-3 font-label text-label-sm">
                        <span className={tx.points >= 0 ? 'text-primary' : 'text-on-surface-variant'}>
                          {tx.points >= 0 ? 'Verified' : 'Redeemed'}
                        </span>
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
          </section>
        </div>

        {/* Right Column Widgets */}
        <div className="flex flex-col gap-gutter-lg">
          {/* Quick Access to Pag-ila */}
          <Link
            href="/pag-ila"
            className="bg-primary text-on-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-sm hover:bg-success transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-md bg-on-primary/15 flex items-center justify-center">
                <Camera className="w-5 h-5" aria-hidden="true" />
              </span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-headline text-headline-sm mt-1">Pag-ila Waste Scanner</h3>
            <p className="font-body text-body-md text-on-primary/90">
              Not sure which SONHS bin to use? Upload a photo for instant recyclability and disposal guidance.
            </p>
          </Link>

          {/* Achievement Badges */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-title-md text-on-surface">Achievement Badges</h3>
              <Link href="/bunga" className="font-label text-label-sm text-primary hover:underline">
                View all (4)
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="p-3 rounded-md bg-surface-container-low border border-outline-variant flex flex-col items-center text-center gap-1.5">
                <span className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                  <Recycle className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-label text-label-sm text-on-surface">
                  Segregation Starter
                </span>
              </div>
              <div className="p-3 rounded-md bg-surface-container-low border border-outline-variant flex flex-col items-center text-center gap-1.5">
                <span className="w-9 h-9 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center">
                  <Droplets className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-label text-label-sm text-on-surface">Tumbler Champion</span>
              </div>
              <div className="p-3 rounded-md bg-surface-container-low border border-outline-variant flex flex-col items-center text-center gap-1.5">
                <span className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <Sprout className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-label text-label-sm text-on-surface">Compost Helper</span>
              </div>
              <div className="p-3 rounded-md bg-surface-container-low border border-outline-variant flex flex-col items-center text-center gap-1.5">
                <span className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center">
                  <Lock className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  Coastal Guardian
                </span>
              </div>
            </div>
          </section>

          {/* Community Announcements */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-title-md text-on-surface">SONHS Announcements</h3>
              <Megaphone className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-gutter-md divide-y divide-outline-variant">
              {state.notifications
                .filter((n) => n.kind === 'announcement' || n.kind === 'challenge')
                .slice(0, 2)
                .map((item, idx) => (
                  <article key={item.id} className={idx > 0 ? 'pt-gutter-md flex flex-col gap-1' : 'flex flex-col gap-1'}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-primary">
                        {item.kind === 'announcement' ? 'Eco-Coordinator' : 'USAB Youth'}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {item.timestamp.split('·')[0].trim()}
                      </span>
                    </div>
                    <h4 className="font-title text-title-sm text-on-surface">{item.title}</h4>
                    <p className="font-body text-body-sm text-on-surface-variant">{item.body}</p>
                  </article>
                ))}
            </div>
          </section>
        </div>
      </div>
    </UserShell>
  );
}
