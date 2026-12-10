'use client';

import React, { useState } from 'react';
import AdminShell from '@/components/AdminShell';
import { useUsab } from '@/components/UsabProvider';

export default function AdminBungaPage() {
  const { state, recordManualAdjustment, showToast } = useUsab();
  const [student, setStudent] = useState('Maya Santos (SONHS-2026-0418)');
  const [points, setPoints] = useState(25);
  const [reason, setReason] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!student.trim()) {
      showToast('Please enter a student name or ID.', 'error');
      return;
    }
    recordManualAdjustment({
      student: student.trim(),
      points: Number(points) || 0,
      reason: reason.trim() || 'Coordinator Bonus Verification',
    });
    setReason('');
  };

  return (
    <AdminShell
      title="Bunga Management"
      subtitle="Reward rules, point balances, and manual audit adjustments"
    >
      <div className="grid md:grid-cols-2 gap-gutter-lg">
        <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-lg text-on-surface">Active Reward Rules</h2>
          <div className="flex flex-col divide-y divide-outline-variant font-body text-body-md">
            <div className="py-2.5 flex justify-between">
              <span>Pag-ila Verified Waste Scan</span>
              <span className="font-mono text-primary tabular-nums">+15 pts</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span>Uswag Campus Challenge</span>
              <span className="font-mono text-primary tabular-nums">+50–75 pts</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span>Coastal Cleanup Event</span>
              <span className="font-mono text-primary tabular-nums">+120 pts</span>
            </div>
          </div>

          <div className="pt-2 border-t border-outline-variant flex flex-col gap-2">
            <h3 className="font-title text-title-sm text-on-surface">Current Reward Stock</h3>
            <div className="flex flex-col gap-1.5">
              {state.rewards.map((rw) => (
                <div
                  key={rw.id}
                  className="flex items-center justify-between font-body text-body-sm text-on-surface-variant"
                >
                  <span>{rw.name}</span>
                  <span className="font-mono tabular-nums">
                    {rw.cost} pts · {rw.stock} left
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md"
        >
          <h2 className="font-title text-title-lg text-on-surface">
            Manual Point Adjustment (Audit Logged)
          </h2>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="adj-student" className="font-label text-label-md text-on-surface">
              Student
            </label>
            <input
              id="adj-student"
              type="text"
              value={student}
              onChange={(e) => setStudent(e.target.value)}
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="adj-points" className="font-label text-label-md text-on-surface">
              Points (+/-)
            </label>
            <input
              id="adj-points"
              type="number"
              value={points}
              onChange={(e) => setPoints(Number(e.target.value))}
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-mono text-mono-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="adj-reason" className="font-label text-label-md text-on-surface">
              Audit Reason
            </label>
            <input
              id="adj-reason"
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Science Fair Eco-Booth"
              className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
          >
            Record Adjustment
          </button>
        </form>
      </div>

      {/* Audit Log */}
      <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
        <h2 className="font-title text-title-lg text-on-surface">
          Coordinator Adjustment Audit Trail ({state.bungaAuditLogs.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant font-label text-label-sm text-on-surface-variant">
                <th className="py-2.5 pr-4">Student</th>
                <th className="py-2.5 pr-4">Reason</th>
                <th className="py-2.5 pr-4">Moderator</th>
                <th className="py-2.5 pr-4">Date</th>
                <th className="py-2.5 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-body-md">
              {state.bungaAuditLogs.map((entry) => (
                <tr key={entry.id}>
                  <td className="py-3 pr-4 font-title text-title-sm text-on-surface">
                    {entry.student}
                  </td>
                  <td className="py-3 pr-4 text-on-surface-variant">{entry.reason}</td>
                  <td className="py-3 pr-4 text-on-surface-variant">{entry.moderator}</td>
                  <td className="py-3 pr-4 text-on-surface-variant whitespace-nowrap">
                    {entry.date}
                  </td>
                  <td
                    className={`py-3 text-right font-mono tabular-nums ${
                      entry.points >= 0 ? 'text-primary' : 'text-error'
                    }`}
                  >
                    {entry.points >= 0 ? `+${entry.points}` : entry.points} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
