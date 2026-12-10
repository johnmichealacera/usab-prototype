'use client';

import React, { useState } from 'react';
import AdminShell from '@/components/AdminShell';
import { useUsab } from '@/components/UsabProvider';
import type { UswagChallenge } from '@/lib/types';
import { Plus, CheckCircle2, X } from 'lucide-react';

export default function AdminUswagPage() {
  const { state, decideSubmission, createChallenge, showToast } = useUsab();
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<UswagChallenge['category']>('campus');
  const [points, setPoints] = useState(60);
  const [deadlineLabel, setDeadlineLabel] = useState('Ends May 30');
  const [description, setDescription] = useState('');

  const pendingSubmissions = state.submissions.filter((s) => s.status === 'Pending Review');
  const reviewedSubmissions = state.submissions.filter((s) => s.status !== 'Pending Review');

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      showToast('Please provide a challenge title and description.', 'error');
      return;
    }
    const imageMap: Record<UswagChallenge['category'], string> = {
      campus: '/images/tumbler-canteen.jpg',
      community: '/images/coastal-cleanup.jpg',
      segregation: '/images/cardboard-boxes.jpg',
    };
    createChallenge({
      title: title.trim(),
      category,
      points: Number(points) || 50,
      deadlineLabel: deadlineLabel.trim() || 'Ongoing',
      description: description.trim(),
      image: imageMap[category],
    });
    setTitle('');
    setDescription('');
    setModalOpen(false);
  };

  return (
    <AdminShell
      title="Uswag Management"
      subtitle="Create challenges and review student photo evidence"
      headerRight={
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:opacity-95"
        >
          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Create Challenge</span>
        </button>
      }
    >
      {/* Pending Student Evidence */}
      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-title text-title-lg text-on-surface">
          Student Evidence Submissions (Pending · {pendingSubmissions.length})
        </h2>

        {pendingSubmissions.length === 0 ? (
          <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <p className="font-body text-body-md text-on-surface-variant">
              No pending photo submissions right now. All student evidence has been reviewed.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-gutter-md">
            {pendingSubmissions.map((sub) => (
              <div
                key={sub.id}
                className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-title text-title-md text-on-surface">
                      {sub.studentName} · {sub.studentSection}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      Challenge: {sub.challengeTitle} (+{sub.rewardPoints} pts)
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm shrink-0">
                    Pending
                  </span>
                </div>
                <img
                  src={sub.photoUrl}
                  alt={`Evidence submitted by ${sub.studentName}`}
                  className="w-full h-44 object-cover rounded-md border border-outline-variant"
                  referrerPolicy="no-referrer"
                />
                <p className="font-body text-body-sm text-on-surface-variant">
                  “{sub.note}”
                </p>
                <div className="flex gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => decideSubmission(sub.id, 'Rejected')}
                    className="flex-1 py-2 rounded-DEFAULT border border-error text-error font-label text-label-md hover:bg-error-container"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => decideSubmission(sub.id, 'Approved')}
                    className="flex-1 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:opacity-95"
                  >
                    Approve &amp; Award
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Active Challenges & Reviewed History */}
      <section className="grid lg:grid-cols-2 gap-gutter-lg">
        <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-lg text-on-surface">
            Active SONHS Challenges ({state.challenges.length})
          </h2>
          <div className="flex flex-col divide-y divide-outline-variant">
            {state.challenges.map((ch) => (
              <div key={ch.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-title text-title-sm text-on-surface truncate">{ch.title}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {ch.deadlineLabel} · {ch.joinedCount} joined
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-mono text-mono-sm tabular-nums shrink-0">
                  +{ch.points} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-lg text-on-surface">
            Recently Reviewed ({reviewedSubmissions.length})
          </h2>
          <div className="flex flex-col divide-y divide-outline-variant">
            {reviewedSubmissions.map((sub) => (
              <div key={sub.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-title text-title-sm text-on-surface truncate">
                    {sub.studentName} — {sub.challengeTitle}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant truncate">
                    {sub.feedback}
                  </p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full font-label text-label-sm shrink-0 ${
                    sub.status === 'Approved'
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-error-container text-on-error-container'
                  }`}
                >
                  {sub.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-challenge-title"
          className="fixed inset-0 z-50 bg-on-surface/50 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-xl">
            <div className="flex items-center justify-between">
              <h2 id="create-challenge-title" className="font-title text-title-lg text-on-surface">
                Create Uswag Challenge
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <form onSubmit={handleCreateChallenge} className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ch-title" className="font-label text-label-md text-on-surface">
                  Challenge Title
                </label>
                <input
                  id="ch-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Plastic-Free Intramurals Week"
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ch-cat" className="font-label text-label-md text-on-surface">
                    Category
                  </label>
                  <select
                    id="ch-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as UswagChallenge['category'])}
                    className="px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option value="campus">Campus</option>
                    <option value="community">Community</option>
                    <option value="segregation">Segregation</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ch-pts" className="font-label text-label-md text-on-surface">
                    Bunga Points
                  </label>
                  <input
                    id="ch-pts"
                    type="number"
                    min={10}
                    max={500}
                    value={points}
                    onChange={(e) => setPoints(Number(e.target.value))}
                    className="px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-mono text-mono-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ch-deadline" className="font-label text-label-md text-on-surface">
                  Schedule / Deadline
                </label>
                <input
                  id="ch-deadline"
                  type="text"
                  value={deadlineLabel}
                  onChange={(e) => setDeadlineLabel(e.target.value)}
                  placeholder="e.g., Ends May 30"
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ch-desc" className="font-label text-label-md text-on-surface">
                  Instructions &amp; Photo Proof Requirement
                </label>
                <textarea
                  id="ch-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what students need to do and photograph..."
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-DEFAULT border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container-low"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:opacity-95"
                >
                  Publish Challenge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
