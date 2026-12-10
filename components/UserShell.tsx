'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Leaf,
  LayoutDashboard,
  Camera,
  Trophy,
  Store,
  Map as MapIcon,
  HeartHandshake,
  Star,
  Bell,
  User,
  ArrowLeftRight,
  Menu,
  X,
} from 'lucide-react';
import { useUsab } from './UsabProvider';

interface UserShellProps {
  title: string;
  subtitle?: string;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/pag-ila', label: 'Pag-ila', icon: Camera },
  { href: '/uswag', label: 'Uswag', icon: Trophy },
  { href: '/market', label: 'Market', icon: Store },
  { href: '/agihan', label: 'Agihan', icon: MapIcon },
  { href: '/duyog', label: 'Duyog', icon: HeartHandshake },
  { href: '/bunga', label: 'Bunga', icon: Star },
  { href: '/pagpukaw', label: 'Notifications', icon: Bell, showUnread: true },
  { href: '/profile', label: 'Profile', icon: User },
];

export default function UserShell({
  title,
  subtitle,
  headerRight,
  children,
}: UserShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { currentUser, unreadCount } = useUsab();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface font-body antialiased">
      {/* Mobile/Tablet Drawer Backdrop */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-on-surface/40 z-40 lg:hidden"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Responsive Web Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 min-h-screen bg-surface-container-lowest border-r border-outline-variant flex flex-col justify-between transform transition-transform duration-200 lg:translate-x-0 lg:static ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-gutter-lg flex flex-col gap-gutter-lg">
          {/* Brand */}
          <div className="flex items-center justify-between gap-gutter-sm">
            <Link
              href="/dashboard"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-gutter-sm"
            >
              <span className="w-10 h-10 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-headline-sm text-on-surface leading-none">
                  USAB
                </span>
                <span className="font-label text-label-sm text-on-surface-variant mt-0.5">
                  Socorro NHS Pilot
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

          {/* Primary Navigation */}
          <nav aria-label="User Portal Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-DEFAULT font-label text-label-lg transition-colors duration-150 ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </span>
                  {item.showUnread && (
                    <span
                      role="status"
                      className={`inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full font-label text-label-sm tabular-nums ${
                        isActive
                          ? 'bg-on-primary text-primary'
                          : 'bg-primary text-on-primary'
                      }`}
                    >
                      {unreadCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User & Portal Switcher */}
        <div className="p-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
          <Link
            href="/profile"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center gap-gutter-sm p-2 rounded-md bg-surface-container-low hover:bg-surface-container transition-colors"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-9 h-9 rounded-full object-cover shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0 flex-1">
              <p className="font-title text-title-sm text-on-surface truncate">
                {currentUser.name}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant truncate">
                {currentUser.schoolSection}
              </p>
            </div>
          </Link>
          <Link
            href="/admin"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center justify-between px-3 py-2 rounded-DEFAULT border border-outline-variant text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface font-label text-label-md transition-colors"
          >
            <span className="whitespace-nowrap">Switch to Admin Portal</span>
            <ArrowLeftRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </aside>

      {/* Main Column */}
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
