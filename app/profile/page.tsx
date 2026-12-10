'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import UserShell from '@/components/UserShell';
import { useUsab } from '@/components/UsabProvider';

export default function ProfilePage() {
  const { state, currentUser, updateProfile, updatePreferences, resetDemoData } = useUsab();

  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [orgLabel, setOrgLabel] = useState(currentUser.orgLabel);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, orgLabel });
  };

  return (
    <UserShell
      title="Profile & Settings"
      subtitle="Account details, school affiliation, and privacy preferences"
      headerRight={
        <Link
          href="/auth"
          className="px-3.5 py-2 rounded-DEFAULT border border-outline-variant text-error font-label text-label-md hover:bg-error-container transition-colors whitespace-nowrap"
        >
          Sign Out
        </Link>
      }
    >
      <div className="max-w-5xl w-full flex flex-col gap-gutter-lg">
        {/* Identity Card */}
        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-primary-container shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                {currentUser.name}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Socorro National High School · {currentUser.schoolSection}
              </p>
              <p className="font-mono text-mono-sm text-primary mt-0.5">
                Student ID: {currentUser.studentId}
              </p>
            </div>
          </div>
          <span className="font-label text-label-md text-primary self-start sm:self-center">
            YES-O Member
          </span>
        </section>

        {/* Account & Notification Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          <form
            onSubmit={handleSave}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
          >
            <h3 className="font-title text-title-md text-on-surface">Account Details</h3>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md">Full Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3 py-2 rounded-DEFAULT border border-outline-variant text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-3 py-2 rounded-DEFAULT border border-outline-variant text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md">Section / Organization</span>
              <input
                type="text"
                required
                value={orgLabel}
                onChange={(e) => setOrgLabel(e.target.value)}
                className="px-3 py-2 rounded-DEFAULT border border-outline-variant text-body-md"
              />
            </label>
            <div className="flex items-center justify-between pt-1">
              <button
                type="submit"
                className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={resetDemoData}
                className="font-label text-label-sm text-on-surface-variant hover:text-error"
              >
                Reset Pilot Data
              </button>
            </div>
          </form>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-md text-on-surface">
              Notifications &amp; Privacy
            </h3>
            <label className="flex items-center justify-between gap-4 py-2 border-b border-outline-variant cursor-pointer">
              <div>
                <p className="font-title text-title-sm text-on-surface">Challenge Reminders</p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Notify before Uswag deadlines
                </p>
              </div>
              <input
                type="checkbox"
                checked={state.preferences.challengeReminders}
                onChange={(e) => updatePreferences({ challengeReminders: e.target.checked })}
                className="rounded-sm border-outline-variant text-primary accent-primary w-4 h-4"
              />
            </label>
            <label className="flex items-center justify-between gap-4 py-2 border-b border-outline-variant cursor-pointer">
              <div>
                <p className="font-title text-title-sm text-on-surface">Bunga Reward Alerts</p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Notify when submissions are approved
                </p>
              </div>
              <input
                type="checkbox"
                checked={state.preferences.bungaRewardAlerts}
                onChange={(e) => updatePreferences({ bungaRewardAlerts: e.target.checked })}
                className="rounded-sm border-outline-variant text-primary accent-primary w-4 h-4"
              />
            </label>
            <label className="flex items-center justify-between gap-4 py-2 cursor-pointer">
              <div>
                <p className="font-title text-title-sm text-on-surface">
                  Show Section Recognition
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Include my points in Grade 10 Narra total
                </p>
              </div>
              <input
                type="checkbox"
                checked={state.preferences.showSectionRecognition}
                onChange={(e) => updatePreferences({ showSectionRecognition: e.target.checked })}
                className="rounded-sm border-outline-variant text-primary accent-primary w-4 h-4"
              />
            </label>
          </div>
        </div>
      </div>
    </UserShell>
  );
}
