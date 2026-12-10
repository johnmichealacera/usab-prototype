'use client';

import React, { useState } from 'react';
import AdminShell from '@/components/AdminShell';
import { useUsab } from '@/components/UsabProvider';
import { Megaphone, Bell } from 'lucide-react';

export default function AdminPagpukawPage() {
  const { state, broadcastAnnouncement, showToast } = useUsab();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      showToast('Please complete both the announcement title and message.', 'error');
      return;
    }
    broadcastAnnouncement({ title, body });
    setTitle('');
    setBody('');
  };

  return (
    <AdminShell
      title="Pagpukaw Notifications"
      subtitle="Broadcast campus-wide announcements and track recent alerts"
    >
      <div className="grid lg:grid-cols-3 gap-gutter-lg">
        <form
          onSubmit={handlePublish}
          className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md h-fit"
        >
          <div className="flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-primary" aria-hidden="true" />
            <h2 className="font-title text-title-lg text-on-surface">Compose Broadcast</h2>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pub-title" className="font-label text-label-md text-on-surface">
              Announcement Title
            </label>
            <input
              id="pub-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Plastic-Free Friday Campus Assembly"
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pub-body" className="font-label text-label-md text-on-surface">
              Message Body
            </label>
            <textarea
              id="pub-body"
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write instructions for students and barangay members..."
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
          >
            Send to All Users
          </button>
        </form>

        <div className="lg:col-span-2 p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-lg text-on-surface">
            Notification Log ({state.notifications.length})
          </h2>
          <div className="flex flex-col divide-y divide-outline-variant">
            {state.notifications.map((n) => (
              <div key={n.id} className="py-3.5 flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Bell className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-title text-title-sm text-on-surface">{n.title}</p>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      {n.timestamp}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">{n.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
