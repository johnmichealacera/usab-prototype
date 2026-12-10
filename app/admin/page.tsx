'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AdminShell from '@/components/AdminShell';
import { useUsab } from '@/components/UsabProvider';
import {
  Megaphone,
  Users,
  CheckCircle2,
  ScanLine,
  Star,
  Store,
  Recycle,
  X,
  ArrowRight,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const {
    state,
    pendingModerationCount,
    decideSubmission,
    resolvePagIlaReport,
    approveMarketListing,
    broadcastAnnouncement,
    showToast,
  } = useUsab();

  const [announceOpen, setAnnounceOpen] = useState(false);
  const [announceTitle, setAnnounceTitle] = useState('');
  const [announceBody, setAnnounceBody] = useState('');

  const pendingSubmissions = state.submissions.filter((s) => s.status === 'Pending Review');
  const pendingReports = state.pagIlaReports.filter((r) => r.status === 'Pending');
  const pendingMarkets = state.marketListings.filter((m) => m.status === 'Pending Approval');

  const totalUsers = 408 + state.users.length;
  const approvedCount = state.submissions.filter((s) => s.status === 'Approved').length;
  const totalLogs = 278 + state.submissions.length;
  const verifiedLogs = 244 + approvedCount;
  const totalScans = 1244 + state.scanHistory.length;
  const totalListings = 33 + state.marketListings.length;

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announceTitle.trim() || !announceBody.trim()) {
      showToast('Please enter both a title and announcement message.', 'error');
      return;
    }
    broadcastAnnouncement({ title: announceTitle, body: announceBody });
    setAnnounceTitle('');
    setAnnounceBody('');
    setAnnounceOpen(false);
  };

  return (
    <AdminShell
      title="Admin Overview"
      subtitle="Socorro National High School Pilot · Demonstration Analytics"
      headerRight={
        <button
          type="button"
          onClick={() => setAnnounceOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:opacity-95 transition-opacity"
        >
          <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">New Announcement</span>
          <span className="sm:hidden">Announce</span>
        </button>
      }
    >
      {/* 6 KPI Cards (3x2 grid) */}
      <section aria-label="Pilot Key Metrics" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
        <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Total Registered Users
            </span>
            <Users className="w-5 h-5 text-primary" aria-hidden="true" />
          </div>
          <span className="font-headline text-headline-lg text-on-surface tabular-nums">
            {totalUsers}
          </span>
          <span className="font-body text-body-sm text-primary">
            318 active this week (77%)
          </span>
        </div>

        <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Challenge Participation
            </span>
            <CheckCircle2 className="w-5 h-5 text-primary" aria-hidden="true" />
          </div>
          <span className="font-headline text-headline-lg text-on-surface tabular-nums">
            {totalLogs} logs
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {verifiedLogs} verified · {pendingSubmissions.length} pending review
          </span>
        </div>

        <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Pag-ila Classifications
            </span>
            <ScanLine className="w-5 h-5 text-primary" aria-hidden="true" />
          </div>
          <span className="font-headline text-headline-lg text-on-surface tabular-nums">
            {totalScans.toLocaleString()}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            52% Recyclable · 31% Biodegradable
          </span>
        </div>

        <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Bunga Points Distributed
            </span>
            <Star className="w-5 h-5 text-warning" aria-hidden="true" />
          </div>
          <span className="font-headline text-headline-lg text-on-surface tabular-nums">
            {(24670 + state.bungaEarnedSemester).toLocaleString()} pts
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {(4020 + state.bungaRedeemedTotal).toLocaleString()} pts redeemed for rewards
          </span>
        </div>

        <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Marketplace Activity
            </span>
            <Store className="w-5 h-5 text-primary" aria-hidden="true" />
          </div>
          <span className="font-headline text-headline-lg text-on-surface tabular-nums">
            {totalListings} listings
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            22 completed exchanges · {pendingMarkets.length} pending
          </span>
        </div>

        <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              Verified Waste Diverted
            </span>
            <Recycle className="w-5 h-5 text-primary" aria-hidden="true" />
          </div>
          <span className="font-headline text-headline-lg text-primary tabular-nums">
            612.8 kg
          </span>
          <span className="font-body text-body-sm text-primary">
            +18% vs. last month
          </span>
        </div>
      </section>

      {/* Moderation Queue + Classification Mix */}
      <section className="grid lg:grid-cols-3 gap-gutter-lg">
        <div className="lg:col-span-2 p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-title text-title-lg text-on-surface">
                Moderation Queue ({pendingModerationCount})
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Pending Uswag photo evidence, Pag-ila flags, and Market listings
              </p>
            </div>
            <Link
              href="/admin/uswag"
              className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
            >
              <span>Review Uswag</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {pendingModerationCount === 0 ? (
            <div className="p-gutter-lg rounded-md bg-surface-container-low border border-outline-variant flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              <div>
                <p className="font-title text-title-sm text-on-surface">All moderation queues cleared</p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  New student submissions, waste scan reports, and market listings will appear here automatically.
                </p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant font-label text-label-sm text-on-surface-variant">
                    <th className="py-2.5 pr-4">Item / Submission</th>
                    <th className="py-2.5 pr-4">User</th>
                    <th className="py-2.5 pr-4">Type</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant font-body text-body-md">
                  {pendingSubmissions.map((sub) => (
                    <tr key={sub.id}>
                      <td className="py-3 pr-4">
                        <p className="font-title text-title-sm text-on-surface">{sub.challengeTitle}</p>
                        <p className="font-body text-body-sm text-on-surface-variant line-clamp-1">
                          {sub.note}
                        </p>
                      </td>
                      <td className="py-3 pr-4 text-on-surface-variant whitespace-nowrap">
                        {sub.studentName}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm whitespace-nowrap">
                          Uswag Proof
                        </span>
                      </td>
                      <td className="py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => decideSubmission(sub.id, 'Approved')}
                          className="px-2.5 py-1 rounded-DEFAULT bg-primary text-on-primary font-label text-label-sm hover:opacity-95"
                        >
                          Approve
                        </button>
                      </td>
                    </tr>
                  ))}

                  {pendingReports.map((rep) => (
                    <tr key={rep.id}>
                      <td className="py-3 pr-4">
                        <p className="font-title text-title-sm text-on-surface">
                          {rep.reportedItem}
                        </p>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {rep.aiPrediction} → {rep.studentSuggestion}
                        </p>
                      </td>
                      <td className="py-3 pr-4 text-on-surface-variant whitespace-nowrap">
                        {rep.reportedBy}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label text-label-sm whitespace-nowrap">
                          Pag-ila Flag
                        </span>
                      </td>
                      <td className="py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => resolvePagIlaReport(rep.id, 'Corrected')}
                          className="px-2.5 py-1 rounded-DEFAULT border border-outline-variant text-on-surface font-label text-label-sm hover:bg-surface-container-low"
                        >
                          Verify Fix
                        </button>
                      </td>
                    </tr>
                  ))}

                  {pendingMarkets.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 pr-4">
                        <p className="font-title text-title-sm text-on-surface">{item.title}</p>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {item.categoryLabel} · {item.priceLabel}
                        </p>
                      </td>
                      <td className="py-3 pr-4 text-on-surface-variant whitespace-nowrap">
                        {item.sellerName}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm whitespace-nowrap">
                          Market Listing
                        </span>
                      </td>
                      <td className="py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => approveMarketListing(item.id, true)}
                          className="px-2.5 py-1 rounded-DEFAULT bg-primary text-on-primary font-label text-label-sm hover:opacity-95"
                        >
                          Approve
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pag-ila Classification Mix */}
        <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
          <div>
            <h2 className="font-title text-title-lg text-on-surface">
              Pag-ila Classification Mix
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Distribution across SONHS &amp; barangay scans
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div>
              <div className="flex justify-between font-body text-body-sm mb-1">
                <span>Recyclable (PET, Paper, Tin)</span>
                <span className="font-mono tabular-nums">52%</span>
              </div>
              <div className="h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '52%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-body text-body-sm mb-1">
                <span>Biodegradable (Compostable)</span>
                <span className="font-mono tabular-nums">31%</span>
              </div>
              <div className="h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                <div className="h-full bg-secondary rounded-full" style={{ width: '31%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-body text-body-sm mb-1">
                <span>Non-Recyclable / Residual</span>
                <span className="font-mono tabular-nums">13%</span>
              </div>
              <div className="h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                <div className="h-full bg-outline rounded-full" style={{ width: '13%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-body text-body-sm mb-1">
                <span>Special / E-Waste</span>
                <span className="font-mono tabular-nums">4%</span>
              </div>
              <div className="h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                <div className="h-full bg-error rounded-full" style={{ width: '4%' }} />
              </div>
            </div>
          </div>

          <div className="mt-auto pt-3 border-t border-outline-variant flex items-center justify-between">
            <span className="font-body text-body-sm text-on-surface-variant">
              Recent scans logged
            </span>
            <Link
              href="/admin/reports"
              className="font-label text-label-md text-primary hover:underline"
            >
              Export Reports
            </Link>
          </div>
        </div>
      </section>

      {/* New Announcement Modal */}
      {announceOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-announce-title"
          className="fixed inset-0 z-50 bg-on-surface/50 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-xl">
            <div className="flex items-center justify-between">
              <h2 id="admin-announce-title" className="font-title text-title-lg text-on-surface">
                Broadcast Pilot Announcement
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setAnnounceOpen(false)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <form onSubmit={handleBroadcast} className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ann-title" className="font-label text-label-md text-on-surface">
                  Announcement Headline
                </label>
                <input
                  id="ann-title"
                  type="text"
                  value={announceTitle}
                  onChange={(e) => setAnnounceTitle(e.target.value)}
                  placeholder="e.g., Saturday Coastal Cleanup Assembly at 6:30 AM"
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ann-body" className="font-label text-label-md text-on-surface">
                  Message to SONHS &amp; Barangay Members
                </label>
                <textarea
                  id="ann-body"
                  rows={4}
                  value={announceBody}
                  onChange={(e) => setAnnounceBody(e.target.value)}
                  placeholder="Include assembly site, required gear, and Bunga reward points..."
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex items-center justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setAnnounceOpen(false)}
                  className="px-4 py-2 rounded-DEFAULT border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container-low"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:opacity-95"
                >
                  Publish to Pagpukaw
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
