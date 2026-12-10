'use client';

import React, { useMemo, useState } from 'react';
import AdminShell from '@/components/AdminShell';
import { useUsab } from '@/components/UsabProvider';
import type { UsabUser, UserRole } from '@/lib/types';
import { Search, X } from 'lucide-react';

export default function AdminUsersPage() {
  const { state, updateUserRoleOrStatus } = useUsab();
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'All' | UserRole>('All');
  const [editingUser, setEditingUser] = useState<UsabUser | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole>('Student');
  const [selectedStatus, setSelectedStatus] = useState<UsabUser['status']>('Active');

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.users.filter((u) => {
      const matchesRole = roleFilter === 'All' || u.role === roleFilter;
      const matchesQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.schoolSection.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q) ||
        u.studentId.toLowerCase().includes(q);
      return matchesRole && matchesQuery;
    });
  }, [state.users, query, roleFilter]);

  const openManage = (user: UsabUser) => {
    setEditingUser(user);
    setSelectedRole(user.role);
    setSelectedStatus(user.status);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    updateUserRoleOrStatus(editingUser.id, selectedRole, selectedStatus);
    setEditingUser(null);
  };

  const totalCount = 408 + state.users.length;

  return (
    <AdminShell
      title="User Management"
      subtitle="Manage SONHS students, teachers, and community accounts"
      headerRight={
        <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
          {totalCount} total users
        </span>
      }
    >
      <div className="flex flex-col sm:flex-row gap-gutter-sm">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search users"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, section, or role..."
            className="w-full pl-9 pr-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
          />
        </div>
        <select
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as 'All' | UserRole)}
          className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
        >
          <option value="All">All Roles</option>
          <option value="Student">Student</option>
          <option value="Moderator">Moderator</option>
          <option value="Admin">Admin</option>
        </select>
      </div>

      <div className="p-gutter-lg rounded-md bg-surface-container-lowest border border-outline-variant overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline-variant font-label text-label-sm text-on-surface-variant">
              <th className="py-2.5 pr-4">Name</th>
              <th className="py-2.5 pr-4">School / Section</th>
              <th className="py-2.5 pr-4">Role</th>
              <th className="py-2.5 pr-4">Status</th>
              <th className="py-2.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant font-body text-body-md">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-6 text-center text-on-surface-variant">
                  No matching accounts found.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <p className="font-title text-title-sm text-on-surface">{user.name}</p>
                        <p className="font-mono text-mono-sm text-on-surface-variant">
                          {user.studentId}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-on-surface-variant">{user.schoolSection}</td>
                  <td className="py-3 pr-4">{user.role}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                        user.status === 'Active'
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-error-container text-on-error-container'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => openManage(user)}
                      className="font-label text-label-md text-primary hover:underline"
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editingUser && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="manage-user-title"
          className="fixed inset-0 z-50 bg-on-surface/50 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-xl">
            <div className="flex items-center justify-between">
              <h2 id="manage-user-title" className="font-title text-title-lg text-on-surface">
                Manage Account · {editingUser.name}
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setEditingUser(null)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <form onSubmit={handleSave} className="flex flex-col gap-gutter-md">
              <div className="p-3 rounded-md bg-surface-container-low border border-outline-variant">
                <p className="font-body text-body-sm text-on-surface-variant">
                  {editingUser.schoolSection} · {editingUser.email}
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-role" className="font-label text-label-md text-on-surface">
                  Portal Role
                </label>
                <select
                  id="edit-role"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                >
                  <option value="Student">Student</option>
                  <option value="Moderator">Moderator</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-status" className="font-label text-label-md text-on-surface">
                  Account Status
                </label>
                <select
                  id="edit-status"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as UsabUser['status'])}
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                >
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
              <div className="flex justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-DEFAULT border border-outline-variant font-label text-label-md text-on-surface hover:bg-surface-container-low"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:opacity-95"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
