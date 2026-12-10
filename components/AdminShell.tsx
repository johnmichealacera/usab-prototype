'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  ClipboardCheck,
  ScanLine,
  Store,
  MapPin,
  HeartHandshake,
  Star,
  Megaphone,
  BarChart3,
  Settings,
  ArrowLeftRight,
  Menu,
  X,
} from 'lucide-react';
import { useUsab } from './UsabProvider';

interface AdminShellProps {
  title: string;
  subtitle?: string;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}

const ADMIN_NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/uswag', label: 'Uswag Management', icon: ClipboardCheck, showPending: true },
  { href: '/admin/pag-ila', label: 'Pag-ila Management', icon: ScanLine },
  { href: '/admin/market', label: 'Market Moderation', icon: Store },
  { href: '/admin/agihan', label: 'Agihan', icon: MapPin },
  { href: '/admin/duyog', label: 'Duyog', icon: HeartHandshake },
  { href: '/admin/bunga', label: 'Bunga', icon: Star },
  { href: '/admin/pagpukaw', label: 'Notifications', icon: Megaphone },
  { href: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { href: '/admin/reports?tab=settings', label: 'Settings', icon: Settings },
];

export default function AdminShell({
  title,
  subtitle,
  headerRight,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { state } = useUsab();
  const pendingUswag = state.submissions.filter((s) => s.status === 'Pending Review').length;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface font-body antialiased">
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-on-surface/40 z-40 lg:hidden"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 min-h-screen bg-surface-container-lowest border-r border-outline-variant flex flex-col justify-between transform transition-transform duration-200 lg:translate-x-0 lg:static ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <Link
              href="/admin"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-gutter-sm"
            >
              <span className="w-10 h-10 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-headline-sm text-on-surface leading-none">
                  USAB Admin
                </span>
                <span className="font-label text-label-sm text-on-surface-variant mt-0.5">
                  SONHS Coordinator
                </span>
              </div>
            </Link>
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-DEFAULT border border-outline-variant text-on-surface"
              aria-label="Close navigation"
              onClick={() => setDrawerOpen(false)}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Admin Portal Navigation" className="flex flex-col gap-0.5">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const baseHref = item.href.split('?')[0];
              const isSettingsLink = item.label === 'Settings';
              const isActive = isSettingsLink ? false : pathname === baseHref;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-DEFAULT font-label text-label-md transition-colors duration-150 ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </span>
                  {item.showPending && pendingUswag > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-mono text-mono-sm tabular-nums">
                      {pendingUswag}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm p-2 rounded-md bg-surface-container-low">
            <img
              src="/images/elena-cruz.jpg"
              alt="Ms. Elena Cruz"
              className="w-9 h-9 rounded-full object-cover shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0 flex-1">
              <p className="font-title text-title-sm text-on-surface truncate">Ms. Elena Cruz</p>
              <p className="font-body text-body-sm text-on-surface-variant truncate">
                Eco-Coordinator
              </p>
            </div>
          </div>
          <Link
            href="/dashboard"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center justify-between px-3 py-2 rounded-DEFAULT border border-outline-variant text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface font-label text-label-md transition-colors"
          >
            <span className="whitespace-nowrap">Switch to User Portal</span>
            <ArrowLeftRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant px-gutter-md lg:px-gutter-xl py-3.5 flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-DEFAULT border border-outline-variant text-on-surface"
              aria-label="Open navigation"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <div>
              <h1 className="font-headline text-headline-md text-on-surface">{title}</h1>
              {subtitle && (
                <p className="font-body text-body-sm text-on-surface-variant hidden sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {headerRight && <div className="flex items-center gap-gutter-sm shrink-0">{headerRight}</div>}
        </header>

        <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
          {children}
        </main>
      </div>
    </div>
  );
}
