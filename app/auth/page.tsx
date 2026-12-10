'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Leaf } from 'lucide-react';
import { useUsab } from '@/components/UsabProvider';

type AuthMode = 'login' | 'register' | 'recover';

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn, registerUser, showToast } = useUsab();

  const paramMode = searchParams.get('mode');
  const initialMode: AuthMode =
    paramMode === 'register' || paramMode === 'recover' ? paramMode : 'login';
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [loginEmail, setLoginEmail] = useState('maya.santos@sonhs.edu.ph');
  const [loginPassword, setLoginPassword] = useState('••••••••••');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regSection, setRegSection] = useState('Grade 10 - Narra');
  const [regPassword, setRegPassword] = useState('');
  const [recoverEmail, setRecoverEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(loginEmail);
    router.push('/dashboard');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim()) return;
    registerUser({ name: regName, email: regEmail, schoolSection: regSection });
    router.push('/dashboard');
  };

  const handleRecover = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Password reset instructions sent to ${recoverEmail}.`, 'success');
    setMode('login');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-gutter-md lg:p-gutter-xl bg-surface text-on-surface font-body antialiased">
      {/* Top Brand Header */}
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-gutter-sm">
          <span className="w-10 h-10 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
            <Leaf className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-headline-sm text-on-surface leading-none">
              USAB
            </span>
            <span className="font-label text-label-sm text-on-surface-variant mt-0.5">
              Socorro NHS Pilot
            </span>
          </div>
        </Link>
        <Link href="/" className="font-label text-label-md text-primary hover:underline">
          Back to Home
        </Link>
      </header>

      {/* Centered Auth Card */}
      <main className="max-w-md w-full mx-auto my-gutter-xl bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
        {/* Mode Switcher Tabs */}
        <div
          className="grid grid-cols-3 p-1 rounded-DEFAULT bg-surface-container border border-outline-variant"
          role="tablist"
        >
          {(['login', 'register', 'recover'] as AuthMode[]).map((tab) => {
            const labels: Record<AuthMode, string> = {
              login: 'Log In',
              register: 'Register',
              recover: 'Recover',
            };
            const active = mode === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab)}
                className={`py-2 rounded-sm font-label text-label-md transition-colors ${
                  active
                    ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {labels[tab]}
              </button>
            );
          })}
        </div>

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="flex flex-col gap-gutter-md">
            <div>
              <h1 className="font-headline text-headline-md text-on-surface">Welcome back</h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Sign in to your SONHS student or coordinator account.
              </p>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">
                School Email or Student ID
              </span>
              <input
                type="text"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">Password</span>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <div className="flex items-center justify-between text-body-sm">
              <label className="inline-flex items-center gap-2 text-on-surface-variant cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded-sm border-outline-variant text-primary accent-primary"
                />
                <span>Keep me signed in</span>
              </label>
              <button
                type="button"
                onClick={() => setMode('recover')}
                className="font-label text-label-sm text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:bg-success transition-colors"
            >
              Sign In to USAB
            </button>
            <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
              <span className="font-body text-body-sm text-on-surface-variant">
                Quick portal access:
              </span>
              <Link
                href="/admin"
                onClick={() => signIn('elena.cruz@sonhs.edu.ph')}
                className="font-label text-label-sm text-primary hover:underline"
              >
                Admin Portal →
              </Link>
            </div>
          </form>
        )}

        {/* REGISTER FORM */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} className="flex flex-col gap-gutter-md">
            <div>
              <h1 className="font-headline text-headline-md text-on-surface">
                Join USAB Socorro
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Create your SONHS student or barangay member account.
              </p>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">Full Name</span>
              <input
                type="text"
                required
                placeholder="e.g., Maya Santos"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">Email Address</span>
              <input
                type="email"
                required
                placeholder="name@sonhs.edu.ph"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                className="w-full px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">
                Grade / Section or Barangay
              </span>
              <input
                type="text"
                required
                value={regSection}
                onChange={(e) => setRegSection(e.target.value)}
                className="w-full px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">Password</span>
              <input
                type="password"
                required
                minLength={8}
                placeholder="At least 8 characters"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                className="w-full px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="w-full py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:bg-success transition-colors"
            >
              Create Account
            </button>
          </form>
        )}

        {/* RECOVER FORM */}
        {mode === 'recover' && (
          <form onSubmit={handleRecover} className="flex flex-col gap-gutter-md">
            <div>
              <h1 className="font-headline text-headline-md text-on-surface">Reset Password</h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Enter your registered email and we will send recovery instructions.
              </p>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">Email Address</span>
              <input
                type="email"
                required
                placeholder="maya.santos@sonhs.edu.ph"
                value={recoverEmail}
                onChange={(e) => setRecoverEmail(e.target.value)}
                className="w-full px-3 py-2.5 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="w-full py-2.5 rounded-DEFAULT bg-primary text-on-primary font-label text-label-lg hover:bg-success transition-colors"
            >
              Send Reset Link
            </button>
          </form>
        )}
      </main>

      <footer className="max-w-5xl w-full mx-auto text-center">
        <p className="font-body text-body-sm text-on-surface-variant">
          USAB Platform · Socorro National High School Eco-Youth Pilot
        </p>
      </footer>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-surface" />}>
      <AuthContent />
    </Suspense>
  );
}
