'use client';

import React from 'react';
import Link from 'next/link';
import {
  Leaf,
  ArrowRight,
  Camera,
  Trophy,
  Star,
  Store,
  Map as MapIcon,
  HeartHandshake,
} from 'lucide-react';
import { useUsab } from '@/components/UsabProvider';

export default function LandingPage() {
  const { state } = useUsab();

  const totalScans = 1244 + state.scanHistory.length;
  const totalUsers = 408 + state.users.length;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      {/* Top Public Web Navigation */}
      <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-4 flex items-center justify-between gap-8">
          <Link href="/" className="flex items-center gap-gutter-sm whitespace-nowrap shrink-0">
            <span className="w-10 h-10 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Leaf className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-headline text-headline-sm text-on-surface leading-none">
              USAB
            </span>
          </Link>

          <nav aria-label="Public Site Navigation" className="hidden md:flex items-center gap-gutter-lg">
            <a
              href="#mission"
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              Mission
            </a>
            <a
              href="#impact"
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              Impact
            </a>
            <a
              href="#features"
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <Link
              href="/dashboard"
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              Student Portal
            </Link>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <Link
              href="/auth"
              className="px-4 py-2 rounded-DEFAULT border border-outline-variant text-on-surface font-label text-label-md hover:bg-surface-container-low transition-colors whitespace-nowrap shrink-0"
            >
              Log In
            </Link>
            <Link
              href="/auth?mode=register"
              className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success transition-colors whitespace-nowrap shrink-0"
            >
              Join USAB
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="mission"
          className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
        >
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <p className="font-label text-label-md text-primary">
              Socorro, Surigao del Norte · Piloted at Socorro National High School
            </p>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Youth-led waste segregation and community sustainability for Socorro.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              USAB equips students aged 15+ and community members to identify recyclables with Pag-ila, complete real-world Uswag eco-challenges, earn Bunga rewards, and exchange reusable materials.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:bg-success transition-colors whitespace-nowrap"
              >
                <span>Explore Student Portal</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-primary font-label text-label-lg hover:bg-surface-container-low transition-colors whitespace-nowrap"
              >
                <span>Coordinator Portal</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container-lowest">
              <img
                src="/images/hero-sonhs-students.jpg"
                alt="Filipino high school students sorting recyclables at Socorro National High School"
                className="w-full h-80 lg:h-96 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-gutter-md bg-surface-container-lowest border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-sm text-on-surface-variant">
                  SONHS Eco-Youth Pilot · Bucas Grande Island
                </span>
                <span className="font-mono text-mono-sm text-primary tabular-nums">
                  {totalUsers}+ youth members
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Environmental Impact Highlights */}
        <section id="impact" className="bg-surface-container-low border-y border-outline-variant py-section">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface-variant">Waste Diverted</span>
              <p className="font-headline text-headline-lg text-primary tabular-nums">612.8 kg</p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Sorted plastics, paper &amp; organics
              </p>
            </article>
            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface-variant">
                Pag-ila Identifications
              </span>
              <p className="font-headline text-headline-lg text-primary tabular-nums">
                {totalScans.toLocaleString()}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                AI-guided sorting checks
              </p>
            </article>
            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface-variant">
                Active Students
              </span>
              <p className="font-headline text-headline-lg text-primary tabular-nums">318</p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Across SONHS grade levels
              </p>
            </article>
            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface-variant">
                Socorro Drop Points
              </span>
              <p className="font-headline text-headline-lg text-primary tabular-nums">
                {state.mapPins.length + 10} bins
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Mapped across campus &amp; barangays
              </p>
            </article>
          </div>
        </section>

        {/* Platform Features Overview */}
        <section
          id="features"
          className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-section flex flex-col gap-gutter-lg"
        >
          <div className="max-w-2xl flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Everything students need to act
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Six connected modules built for everyday environmental habits at school and at home.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
            <Link
              href="/pag-ila"
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-2 hover:border-primary transition-colors"
            >
              <span className="w-10 h-10 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center">
                <Camera className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-on-surface mt-1">
                Pag-ila AI Waste Scanner
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Upload a photo to distinguish recyclable from biodegradable items and view local Socorro bin instructions.
              </p>
            </Link>

            <Link
              href="/uswag"
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-2 hover:border-primary transition-colors"
            >
              <span className="w-10 h-10 rounded-md bg-accent-container text-on-accent-container flex items-center justify-center">
                <Trophy className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-on-surface mt-1">Uswag Challenges</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Join plastic-free canteen drives and coastal cleanups with photo-verified eco-coordinator approval.
              </p>
            </Link>

            <Link
              href="/bunga"
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-2 hover:border-primary transition-colors"
            >
              <span className="w-10 h-10 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <Star className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-on-surface mt-1">Bunga Rewards</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Earn points for verified habits and redeem school supplies, tumblers, or canteen vouchers.
              </p>
            </Link>

            <Link
              href="/market"
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-2 hover:border-primary transition-colors"
            >
              <span className="w-10 h-10 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center">
                <Store className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-on-surface mt-1">Reusable Market</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Exchange clean glass jars, cardboard, and craft recyclables safely within the SONHS community.
              </p>
            </Link>

            <Link
              href="/agihan"
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-2 hover:border-primary transition-colors"
            >
              <span className="w-10 h-10 rounded-md bg-surface-container text-on-surface flex items-center justify-center">
                <MapIcon className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-on-surface mt-1">Agihan Bin Map</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Locate campus segregation bins, e-waste drop boxes, and barangay MRFs across Socorro Island.
              </p>
            </Link>

            <Link
              href="/duyog"
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-2 hover:border-primary transition-colors"
            >
              <span className="w-10 h-10 rounded-md bg-accent-container text-on-accent-container flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-on-surface mt-1">Duyog sa Pag-usab</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Connect with local mangrove planting, youth campaigns, and barangay sustainability partners.
              </p>
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-surface-container-lowest border-t border-outline-variant py-gutter-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-on-surface-variant">
            USAB Environmental Sustainability Platform · Socorro National High School Pilot
          </p>
          <div className="flex items-center gap-gutter-md">
            <Link href="/auth" className="font-label text-label-sm text-primary hover:underline">
              Student Sign In
            </Link>
            <Link href="/admin" className="font-label text-label-sm text-primary hover:underline">
              Admin Portal
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
