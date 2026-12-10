'use client';

import React, { useState } from 'react';
import { ImagePlus, X, Star } from 'lucide-react';
import Link from 'next/link';
import UserShell from '@/components/UserShell';
import { useUsab } from '@/components/UsabProvider';
import type { UswagChallenge } from '@/lib/types';

type CategoryFilter = 'all' | 'campus' | 'community' | 'segregation';

export default function UswagPage() {
  const { state, submitChallengeProof } = useUsab();

  const [category, setCategory] = useState<CategoryFilter>('all');
  const [tab, setTab] = useState<'discover' | 'submissions'>('discover');
  const [modalChallenge, setModalChallenge] = useState<UswagChallenge | null>(null);
  const [note, setNote] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string>('');

  const filteredChallenges = state.challenges.filter(
    (c) => category === 'all' || c.category === category
  );

  const handlePhotoUpload = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setPhotoPreview((ev.target?.result as string) || '');
    reader.readAsDataURL(file);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalChallenge) return;
    submitChallengeProof({
      challengeId: modalChallenge.id,
      challengeTitle: modalChallenge.title,
      rewardPoints: modalChallenge.points,
      note,
      photoUrl: photoPreview || modalChallenge.image,
    });
    setModalChallenge(null);
    setNote('');
    setPhotoPreview('');
    setTab('submissions');
  };

  return (
    <UserShell
      title="Uswag Challenges"
      subtitle="Real-world campus and community environmental actions"
      headerRight={
        <Link
          href="/bunga"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-container text-on-accent-container font-label text-label-md"
        >
          <Star className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono tabular-nums">{state.bungaBalance} Bunga pts</span>
        </Link>
      }
    >
      {/* View Switcher & Category Filter Bar */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div
          className="flex flex-wrap items-center gap-gutter-xs"
          role="group"
          aria-label="Challenge Categories"
        >
          {(
            [
              { key: 'all', label: 'All Challenges' },
              { key: 'campus', label: 'Campus' },
              { key: 'community', label: 'Community' },
              { key: 'segregation', label: 'Segregation' },
            ] as { key: CategoryFilter; label: string }[]
          ).map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setCategory(btn.key)}
              className={`px-3.5 py-1.5 rounded-DEFAULT font-label text-label-md transition-colors whitespace-nowrap ${
                category === btn.key
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div
          className="inline-flex p-1 rounded-DEFAULT bg-surface-container border border-outline-variant self-start"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'discover'}
            onClick={() => setTab('discover')}
            className={`px-4 py-1.5 rounded-sm font-label text-label-md transition-colors whitespace-nowrap ${
              tab === 'discover'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Discover ({state.challenges.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'submissions'}
            onClick={() => setTab('submissions')}
            className={`px-4 py-1.5 rounded-sm font-label text-label-md transition-colors whitespace-nowrap ${
              tab === 'submissions'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            My Submissions ({state.submissions.length})
          </button>
        </div>
      </section>

      {/* TAB 1: DISCOVER CHALLENGES */}
      {tab === 'discover' && (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filteredChallenges.map((ch) => (
            <article
              key={ch.id}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between"
            >
              <div>
                <img
                  src={ch.image}
                  alt={ch.title}
                  className="w-full h-44 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-2 font-label text-label-sm">
                    <span className="capitalize text-primary">{ch.category}</span>
                    <span className="font-mono text-primary tabular-nums">
                      +{ch.points} Bunga
                    </span>
                  </div>
                  <h2 className="font-title text-title-md text-on-surface mt-1">{ch.title}</h2>
                  <p className="font-body text-body-md text-on-surface-variant">{ch.description}</p>
                </div>
              </div>
              <footer className="px-gutter-lg py-3.5 border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-sm text-on-surface-variant">
                  {ch.joinedCount} joined · {ch.deadlineLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setModalChallenge(ch)}
                  className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success transition-colors whitespace-nowrap"
                >
                  {ch.actionLabel}
                </button>
              </footer>
            </article>
          ))}
        </section>
      )}

      {/* TAB 2: MY SUBMISSIONS HISTORY */}
      {tab === 'submissions' && (
        <section>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                    Challenge
                  </th>
                  <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                    Submitted
                  </th>
                  <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                    Status
                  </th>
                  <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                    Moderator Feedback
                  </th>
                  <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant text-right">
                    Reward
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {state.submissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="px-gutter-md py-3.5 font-title text-title-sm text-on-surface">
                      {sub.challengeTitle}
                    </td>
                    <td className="px-gutter-md py-3.5 font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {sub.submittedDate}
                    </td>
                    <td className="px-gutter-md py-3.5 font-label text-label-sm">
                      <span
                        className={
                          sub.status === 'Approved'
                            ? 'text-primary'
                            : sub.status === 'Rejected'
                            ? 'text-error'
                            : 'text-warning'
                        }
                      >
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-gutter-md py-3.5 font-body text-body-sm text-on-surface-variant">
                      {sub.feedback}
                    </td>
                    <td
                      className={`px-gutter-md py-3.5 font-mono text-mono-md text-right tabular-nums ${
                        sub.status === 'Approved' ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      +{sub.rewardPoints}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Evidence Submission Modal */}
      {modalChallenge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 p-gutter-md">
          <form
            onSubmit={handleConfirm}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {modalChallenge.title}
                </h3>
                <p className="font-mono text-mono-sm text-primary tabular-nums">
                  +{modalChallenge.points} Bunga Points upon approval
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalChallenge(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-DEFAULT border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <label className="border-2 border-dashed border-outline-variant rounded-md bg-surface-container-low p-gutter-lg flex flex-col items-center text-center gap-2 cursor-pointer hover:border-primary">
              {photoPreview ? (
                <img
                  src={photoPreview}
                  alt="Evidence preview"
                  className="w-full h-36 object-cover rounded-DEFAULT"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <>
                  <ImagePlus className="w-7 h-7 text-primary" aria-hidden="true" />
                  <span className="font-title text-title-sm text-on-surface">
                    Upload Evidence Photo
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Show your reusable tumbler, sorted bottles, or cleanup bag
                  </span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">Short Activity Note</span>
              <textarea
                rows={2}
                required
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Brought my green tumbler to the SONHS canteen at lunch."
                className="w-full px-3 py-2 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
              />
            </label>

            <div className="flex items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setModalChallenge(null)}
                className="px-4 py-2 rounded-DEFAULT border border-outline-variant font-label text-label-md text-on-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success"
              >
                Submit Evidence
              </button>
            </div>
          </form>
        </div>
      )}
    </UserShell>
  );
}
