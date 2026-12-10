'use client';

import React from 'react';
import { Megaphone, Star, Trophy, CheckCircle2 } from 'lucide-react';
import UserShell from '@/components/UserShell';
import { useUsab } from '@/components/UsabProvider';
import type { NotificationItem } from '@/lib/types';

export default function PagpukawPage() {
  const { state, unreadCount, markNotificationRead, markAllNotificationsRead } = useUsab();

  const renderIcon = (kind: NotificationItem['kind'], unread: boolean) => {
    const iconCls = 'w-4 h-4';
    if (kind === 'announcement') return <Megaphone className={iconCls} aria-hidden="true" />;
    if (kind === 'reward') return <Star className={iconCls} aria-hidden="true" />;
    if (kind === 'challenge') return <Trophy className={iconCls} aria-hidden="true" />;
    return <CheckCircle2 className={iconCls} aria-hidden="true" />;
  };

  return (
    <UserShell
      title="Pagpukaw Notifications"
      subtitle="Announcements, challenge updates, and Bunga reward alerts"
      headerRight={
        <button
          type="button"
          onClick={markAllNotificationsRead}
          disabled={unreadCount === 0}
          className="px-3.5 py-2 rounded-DEFAULT border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-low disabled:opacity-50 transition-colors whitespace-nowrap"
        >
          Mark all as read
        </button>
      }
    >
      <div className="max-w-4xl w-full flex flex-col gap-gutter-md">
        {state.notifications.map((n) => (
          <article
            key={n.id}
            onClick={() => n.unread && markNotificationRead(n.id)}
            className={`rounded-lg p-gutter-md border flex items-start justify-between gap-gutter-md transition-colors ${
              n.unread
                ? 'bg-primary-container/25 border-primary cursor-pointer'
                : 'bg-surface-container-lowest border-outline-variant'
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  n.kind === 'announcement' && n.unread
                    ? 'bg-primary text-on-primary'
                    : n.kind === 'reward' && n.unread
                    ? 'bg-accent text-on-accent'
                    : n.unread
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface-container text-on-surface-variant'
                }`}
              >
                {renderIcon(n.kind, n.unread)}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-title text-title-sm text-on-surface">{n.title}</h2>
                  {n.unread && (
                    <span className="font-label text-label-sm text-primary">· Unread</span>
                  )}
                </div>
                <p className="font-body text-body-md text-on-surface-variant">{n.body}</p>
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  {n.timestamp}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </UserShell>
  );
}
