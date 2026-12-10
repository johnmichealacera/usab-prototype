'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import AdminShell from '@/components/AdminShell';
import { useUsab } from '@/components/UsabProvider';
import { Download, RotateCcw, BarChart3, Settings } from 'lucide-react';

function ReportsAndSettingsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTab = searchParams.get('tab') === 'settings' ? 'settings' : 'reports';
  const [activeTab, setActiveTab] = useState<'reports' | 'settings'>(initialTab);

  const { state, resetDemoData, showToast } = useUsab();
  const [autoApproveMarket, setAutoApproveMarket] = useState(false);
  const [dailyScanCap, setDailyScanCap] = useState(10);
  const [pilotTerm, setPilotTerm] = useState('SY 2025–2026 · Q4 Pilot');

  const switchTab = (tab: 'reports' | 'settings') => {
    setActiveTab(tab);
    router.replace(tab === 'settings' ? '/admin/reports?tab=settings' : '/admin/reports');
  };

  const handleExportCsv = () => {
    const rows = [
      ['Metric', 'Value', 'Notes'],
      ['Total Registered Users', String(408 + state.users.length), 'SONHS + Socorro Barangay'],
      ['Challenge Submissions', String(state.submissions.length), 'Interactive session logs'],
      ['Pag-ila Scans', String(state.scanHistory.length), 'Recent waste classifications'],
      ['Bunga Transactions', String(state.transactions.length), 'Points earned and redeemed'],
      ['Market Listings', String(state.marketListings.length), 'Reusable material exchanges'],
      ['Verified Waste Diverted (kg)', '612.8', '+18% vs last month'],
    ];
    const csvContent = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'usab-sonhs-impact-report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Downloaded USAB SONHS Impact Report CSV.', 'success');
  };

  const handleSavePilotSettings = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Pilot settings saved for SONHS Coordinator workspace.', 'success');
  };

  return (
    <AdminShell
      title={activeTab === 'settings' ? 'Pilot Settings' : 'Impact Reports'}
      subtitle="Export Socorro pilot metrics or adjust campus demonstration controls"
      headerRight={
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:opacity-95"
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Export CSV</span>
        </button>
      }
    >
      {/* Tabs */}
      <div className="flex gap-2 border-b border-outline-variant pb-3">
        <button
          type="button"
          onClick={() => switchTab('reports')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-DEFAULT font-label text-label-md transition-colors ${
            activeTab === 'reports'
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <BarChart3 className="w-4 h-4" aria-hidden="true" />
          <span>Impact Reports</span>
        </button>
        <button
          type="button"
          onClick={() => switchTab('settings')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-DEFAULT font-label text-label-md transition-colors ${
            activeTab === 'settings'
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <Settings className="w-4 h-4" aria-hidden="true" />
          <span>Pilot Settings</span>
        </button>
      </div>

      {activeTab === 'reports' ? (
        <div className="flex flex-col gap-gutter-lg">
          <div className="grid sm:grid-cols-3 gap-gutter-md">
            <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant">
              <p className="font-label text-label-md text-on-surface-variant">
                Diversion Rate (SONHS)
              </p>
              <p className="font-headline text-headline-lg text-primary mt-1 tabular-nums">64.2%</p>
              <p className="font-body text-body-sm text-on-surface-variant mt-1">
                Recyclables + Compostables diverted from landfill
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant">
              <p className="font-label text-label-md text-on-surface-variant">
                Top Performing Section
              </p>
              <p className="font-headline text-headline-md text-on-surface mt-1">
                Grade 10 - Rizal
              </p>
              <p className="font-body text-body-sm text-primary mt-1 tabular-nums">
                184.5 kg verified diverted
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant">
              <p className="font-label text-label-md text-on-surface-variant">
                Pag-ila Model Accuracy
              </p>
              <p className="font-headline text-headline-lg text-on-surface mt-1 tabular-nums">
                94.8%
              </p>
              <p className="font-body text-body-sm text-on-surface-variant mt-1">
                Verified across {state.pagIlaReports.length} student review flags
              </p>
            </div>
          </div>

          <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-on-surface">
              Section Breakdown · Socorro National High School
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant font-label text-label-sm text-on-surface-variant">
                    <th className="py-2.5 pr-4">Section / Group</th>
                    <th className="py-2.5 pr-4">Active Members</th>
                    <th className="py-2.5 pr-4">Diverted Waste</th>
                    <th className="py-2.5 text-right">Bunga Earned</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant font-body text-body-md">
                  <tr>
                    <td className="py-3 pr-4 font-title text-title-sm text-on-surface">
                      Grade 10 - Rizal
                    </td>
                    <td className="py-3 pr-4 tabular-nums">44</td>
                    <td className="py-3 pr-4 tabular-nums">184.5 kg</td>
                    <td className="py-3 text-right font-mono text-primary tabular-nums">
                      6,420 pts
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-title text-title-sm text-on-surface">
                      Grade 9 - Mabini
                    </td>
                    <td className="py-3 pr-4 tabular-nums">41</td>
                    <td className="py-3 pr-4 tabular-nums">152.0 kg</td>
                    <td className="py-3 text-right font-mono text-primary tabular-nums">
                      5,190 pts
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-title text-title-sm text-on-surface">
                      Barangay Poblacion Youth
                    </td>
                    <td className="py-3 pr-4 tabular-nums">36</td>
                    <td className="py-3 pr-4 tabular-nums">146.3 kg</td>
                    <td className="py-3 text-right font-mono text-primary tabular-nums">
                      4,880 pts
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-gutter-lg">
          <form
            onSubmit={handleSavePilotSettings}
            className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md"
          >
            <h2 className="font-title text-title-lg text-on-surface">
              Pilot Program Configuration
            </h2>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="pilot-term" className="font-label text-label-md text-on-surface">
                Active Pilot Term
              </label>
              <input
                id="pilot-term"
                type="text"
                value={pilotTerm}
                onChange={(e) => setPilotTerm(e.target.value)}
                className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="scan-cap" className="font-label text-label-md text-on-surface">
                Daily Bunga-Rewarded Scans Per Student
              </label>
              <input
                id="scan-cap"
                type="number"
                min={1}
                max={30}
                value={dailyScanCap}
                onChange={(e) => setDailyScanCap(Number(e.target.value))}
                className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-mono text-mono-md text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <label className="flex items-center justify-between gap-3 p-3 rounded-md bg-surface-container-low border border-outline-variant cursor-pointer">
              <div>
                <p className="font-title text-title-sm text-on-surface">
                  Require Moderator Approval for Market Listings
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Keep new student swaps in Pending Approval until reviewed
                </p>
              </div>
              <input
                type="checkbox"
                checked={!autoApproveMarket}
                onChange={(e) => setAutoApproveMarket(!e.target.checked)}
                className="w-5 h-5 accent-primary"
              />
            </label>

            <button
              type="submit"
              className="px-4 py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-95 w-fit"
            >
              Save Pilot Settings
            </button>
          </form>

          <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md h-fit">
            <h2 className="font-title text-title-lg text-on-surface">
              Demonstration Workspace Reset
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Restore all submissions, Bunga balances, scan logs, marketplace listings, and announcements to the initial Socorro National High School pilot state.
            </p>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT border border-error text-error font-label text-label-md hover:bg-error-container w-fit"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Pilot Demo Data</span>
            </button>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

export default function AdminReportsPage() {
  return (
    <Suspense
      fallback={
        <AdminShell title="Impact Reports" subtitle="Loading pilot metrics...">
          <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant font-body text-body-md text-on-surface-variant">
            Loading report view...
          </div>
        </AdminShell>
      }
    >
      <ReportsAndSettingsContent />
    </Suspense>
  );
}
