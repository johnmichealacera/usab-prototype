'use client';

import React from 'react';
import AdminShell from '@/components/AdminShell';
import { useUsab } from '@/components/UsabProvider';
import { ScanLine, CheckCircle2 } from 'lucide-react';

export default function AdminPagIlaPage() {
  const { state, resolvePagIlaReport } = useUsab();

  const pendingCount = state.pagIlaReports.filter((r) => r.status === 'Pending').length;

  return (
    <AdminShell
      title="Pag-ila Management"
      subtitle="Review reported classifications & update Socorro disposal rules"
      headerRight={
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant font-mono text-mono-sm text-on-surface tabular-nums">
          <ScanLine className="w-4 h-4 text-primary" aria-hidden="true" />
          <span>{state.scanHistory.length} recent scans</span>
        </span>
      }
    >
      <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-title text-title-lg text-on-surface">
            Reported Classifications Queue ({pendingCount} pending)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant font-label text-label-sm text-on-surface-variant">
                <th className="py-2.5 pr-4">Reported Item</th>
                <th className="py-2.5 pr-4">AI Prediction</th>
                <th className="py-2.5 pr-4">Student Suggestion</th>
                <th className="py-2.5 pr-4">Reported By</th>
                <th className="py-2.5 text-right">Status / Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-body-md">
              {state.pagIlaReports.map((rep) => (
                <tr key={rep.id}>
                  <td className="py-3 pr-4">
                    <p className="font-title text-title-sm text-on-surface">{rep.reportedItem}</p>
                    <p className="font-body text-body-sm text-on-surface-variant">{rep.note}</p>
                  </td>
                  <td className="py-3 pr-4 text-on-surface-variant">{rep.aiPrediction}</td>
                  <td className="py-3 pr-4 text-primary font-label text-label-md">
                    {rep.studentSuggestion}
                  </td>
                  <td className="py-3 pr-4 text-on-surface-variant whitespace-nowrap">
                    {rep.reportedBy}
                  </td>
                  <td className="py-3 text-right whitespace-nowrap">
                    {rep.status === 'Pending' ? (
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => resolvePagIlaReport(rep.id, 'Corrected')}
                          className="px-2.5 py-1 rounded-DEFAULT bg-primary text-on-primary font-label text-label-sm hover:opacity-95"
                        >
                          Apply Fix
                        </button>
                        <button
                          type="button"
                          onClick={() => resolvePagIlaReport(rep.id, 'Dismissed')}
                          className="px-2.5 py-1 rounded-DEFAULT border border-outline-variant text-on-surface-variant font-label text-label-sm hover:bg-surface-container-low"
                        >
                          Dismiss
                        </button>
                      </div>
                    ) : (
                      <span
                        className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                          rep.status === 'Corrected'
                            ? 'bg-primary-container text-on-primary-container'
                            : 'bg-surface-container-high text-on-surface-variant'
                        }`}
                      >
                        {rep.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Socorro Municipal Disposal Rules Reference */}
      <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <h2 className="font-title text-title-lg text-on-surface">
            Active Socorro Disposal Guidance Rules
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <div className="p-gutter-md rounded-md bg-surface-container-low border border-outline-variant">
            <p className="font-title text-title-sm text-primary">Green Bin · Recyclable</p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Clean PET #1 bottles, tin cans, glass jars, dry corrugated cardboard. Rinse and flatten before drop-off.
            </p>
          </div>
          <div className="p-gutter-md rounded-md bg-surface-container-low border border-outline-variant">
            <p className="font-title text-title-sm text-primary">Compost Pit · Biodegradable</p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Fruit peels, food scraps, garden trimmings, untreated leaves. Route to SONHS Vermicompost Shed.
            </p>
          </div>
          <div className="p-gutter-md rounded-md bg-surface-container-low border border-outline-variant">
            <p className="font-title text-title-sm text-on-surface">Residual Bin · Non-Recyclable</p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Foil-lined snack wrappers, soiled tissues, laminated pouches. Dry and pack for eco-brick projects when clean.
            </p>
          </div>
          <div className="p-gutter-md rounded-md bg-surface-container-low border border-outline-variant">
            <p className="font-title text-title-sm text-error">E-Waste Desk · Special</p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Spent batteries, CFL bulbs, broken chargers. Hand directly to Socorro Barangay Hall Special Waste Desk.
            </p>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
