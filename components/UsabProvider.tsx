'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_USAB_STATE } from '@/lib/initial-data';
import type {
  DuyogCampaign,
  MapPinItem,
  MarketListing,
  PagIlaReport,
  ProfilePreferences,
  UsabState,
  UsabUser,
  UserRole,
  UswagChallenge,
  WasteScanItem,
} from '@/lib/types';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

interface ToastMessage {
  id: string;
  text: string;
  variant: 'success' | 'info' | 'error';
}

interface UsabContextValue {
  state: UsabState;
  currentUser: UsabUser;
  unreadCount: number;
  pendingModerationCount: number;
  showToast: (text: string, variant?: 'success' | 'info' | 'error') => void;
  signIn: (emailOrId: string) => void;
  registerUser: (input: { name: string; email: string; schoolSection: string }) => void;
  updateProfile: (input: { name: string; email: string; orgLabel: string }) => void;
  updatePreferences: (prefs: Partial<ProfilePreferences>) => void;
  addScanResult: (scan: Omit<WasteScanItem, 'id' | 'date'>, awardPoints?: boolean) => void;
  reportMisclassification: (input: {
    reportedItem: string;
    aiPrediction: string;
    studentSuggestion: string;
    note: string;
  }) => void;
  resolvePagIlaReport: (id: string, status: PagIlaReport['status']) => void;
  submitChallengeProof: (input: {
    challengeId: string;
    challengeTitle: string;
    rewardPoints: number;
    note: string;
    photoUrl?: string;
  }) => void;
  decideSubmission: (id: string, decision: 'Approved' | 'Rejected') => void;
  createChallenge: (input: Omit<UswagChallenge, 'id' | 'joinedCount' | 'actionLabel'>) => void;
  requestMarketExchange: (listingId: string) => void;
  createMarketListing: (input: {
    title: string;
    category: MarketListing['category'];
    priceLabel: string;
    description: string;
    pickupLocation: string;
    image?: string;
  }) => void;
  approveMarketListing: (id: string, approved: boolean) => void;
  redeemReward: (rewardId: string) => boolean;
  recordManualAdjustment: (input: { student: string; points: number; reason: string }) => void;
  addMapPin: (pin: Omit<MapPinItem, 'id' | 'x' | 'y'>) => void;
  pledgeDuyog: (campaignId: string) => void;
  addDuyogCampaign: (campaign: Omit<DuyogCampaign, 'id' | 'pledged' | 'featured'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  broadcastAnnouncement: (input: { title: string; body: string }) => void;
  updateUserRoleOrStatus: (userId: string, role: UserRole, status: UsabUser['status']) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'usab_platform_state_v1';

const UsabContext = createContext<UsabContextValue | null>(null);

function formatToday(): string {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatNowStamp(): string {
  const now = new Date();
  const d = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const t = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  return `${d} · ${t}`;
}

export function UsabProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UsabState>(INITIAL_USAB_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<UsabState>;
          if (parsed && parsed.users && parsed.challenges) {
            setState({ ...INITIAL_USAB_STATE, ...parsed });
          }
        }
      } catch {
        // Fallback to initial seed state if storage is unreadable
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors on large uploaded previews
    }
  }, [state, hydrated]);

  const showToast = useCallback(
    (text: string, variant: 'success' | 'info' | 'error' = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, text, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const currentUser =
    state.users.find((u) => u.id === state.currentUserId) || state.users[0];

  const unreadCount = state.notifications.filter((n) => n.unread).length;
  const pendingModerationCount =
    state.submissions.filter((s) => s.status === 'Pending Review').length +
    state.pagIlaReports.filter((r) => r.status === 'Pending').length +
    state.marketListings.filter((m) => m.status === 'Pending Approval').length;

  const signIn = useCallback(
    (emailOrId: string) => {
      const q = emailOrId.trim().toLowerCase();
      setState((prev) => {
        const match = prev.users.find(
          (u) => u.email.toLowerCase() === q || u.studentId.toLowerCase() === q
        );
        return match ? { ...prev, currentUserId: match.id } : prev;
      });
      showToast('Signed in to USAB portal.', 'success');
    },
    [showToast]
  );

  const registerUser = useCallback(
    ({ name, email, schoolSection }: { name: string; email: string; schoolSection: string }) => {
      const newUser: UsabUser = {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        schoolSection: schoolSection.trim(),
        studentId: `SONHS-2026-${Math.floor(1000 + Math.random() * 8999)}`,
        role: 'Student',
        status: 'Active',
        avatar: '/images/maya-santos.jpg',
        streakDays: 1,
        wasteDivertedKg: 0,
        orgLabel: schoolSection.trim(),
      };
      setState((prev) => ({
        ...prev,
        users: [newUser, ...prev.users],
        currentUserId: newUser.id,
      }));
      showToast(`Welcome to USAB, ${newUser.name}!`, 'success');
    },
    [showToast]
  );

  const updateProfile = useCallback(
    ({ name, email, orgLabel }: { name: string; email: string; orgLabel: string }) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === prev.currentUserId
            ? { ...u, name: name.trim(), email: email.trim(), orgLabel: orgLabel.trim() }
            : u
        ),
      }));
      showToast('Profile settings saved.', 'success');
    },
    [showToast]
  );

  const updatePreferences = useCallback(
    (prefs: Partial<ProfilePreferences>) => {
      setState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...prefs },
      }));
      showToast('Notification preferences updated.', 'info');
    },
    [showToast]
  );

  const addScanResult = useCallback(
    (scan: Omit<WasteScanItem, 'id' | 'date'>, awardPoints = true) => {
      const dateStr = formatToday();
      const newScan: WasteScanItem = {
        ...scan,
        id: `scan-${Date.now()}`,
        date: dateStr,
      };
      setState((prev) => ({
        ...prev,
        scanHistory: [newScan, ...prev.scanHistory],
        bungaBalance: awardPoints ? prev.bungaBalance + 15 : prev.bungaBalance,
        bungaEarnedSemester: awardPoints
          ? prev.bungaEarnedSemester + 15
          : prev.bungaEarnedSemester,
        transactions: awardPoints
          ? [
              {
                id: `tx-${Date.now()}`,
                description: `Pag-ila Verified Scan: ${scan.itemName}`,
                date: dateStr,
                points: 15,
              },
              ...prev.transactions,
            ]
          : prev.transactions,
      }));
    },
    []
  );

  const reportMisclassification = useCallback(
    (input: {
      reportedItem: string;
      aiPrediction: string;
      studentSuggestion: string;
      note: string;
    }) => {
      const newReport: PagIlaReport = {
        id: `rep-${Date.now()}`,
        reportedItem: input.reportedItem,
        aiPrediction: input.aiPrediction,
        studentSuggestion: input.studentSuggestion,
        note: input.note.trim() || 'Student flagged classification mismatch.',
        status: 'Pending',
        reportedBy: currentUser.name,
        date: formatToday(),
      };
      setState((prev) => ({
        ...prev,
        pagIlaReports: [newReport, ...prev.pagIlaReports],
      }));
      showToast('Thank you! Your feedback has been queued for SONHS Pag-ila moderators.', 'success');
    },
    [currentUser.name, showToast]
  );

  const resolvePagIlaReport = useCallback(
    (id: string, status: PagIlaReport['status']) => {
      setState((prev) => ({
        ...prev,
        pagIlaReports: prev.pagIlaReports.map((r) => (r.id === id ? { ...r, status } : r)),
      }));
      showToast(
        status === 'Corrected'
          ? 'Socorro disposal rule updated and report marked Corrected.'
          : 'Classification report dismissed.',
        'success'
      );
    },
    [showToast]
  );

  const submitChallengeProof = useCallback(
    (input: {
      challengeId: string;
      challengeTitle: string;
      rewardPoints: number;
      note: string;
      photoUrl?: string;
    }) => {
      const newSub = {
        id: `sub-${Date.now()}`,
        challengeId: input.challengeId,
        challengeTitle: input.challengeTitle,
        studentName: currentUser.name,
        studentSection: currentUser.schoolSection,
        submittedDate: formatToday(),
        status: 'Pending Review' as const,
        feedback: 'Queued for Ms. Elena Cruz',
        rewardPoints: input.rewardPoints,
        photoUrl: input.photoUrl || '/images/tumbler-canteen.jpg',
        note: input.note.trim() || 'Submitted photo proof for moderator verification.',
      };
      setState((prev) => ({
        ...prev,
        submissions: [newSub, ...prev.submissions],
        challenges: prev.challenges.map((c) =>
          c.id === input.challengeId ? { ...c, joinedCount: c.joinedCount + 1 } : c
        ),
      }));
      showToast('Challenge evidence submitted for coordinator review!', 'success');
    },
    [currentUser.name, currentUser.schoolSection, showToast]
  );

  const decideSubmission = useCallback(
    (id: string, decision: 'Approved' | 'Rejected') => {
      setState((prev) => {
        const sub = prev.submissions.find((s) => s.id === id);
        if (!sub || sub.status !== 'Pending Review') return prev;
        const awarded = decision === 'Approved' ? sub.rewardPoints : 0;
        const dateStr = formatToday();
        const stamp = formatNowStamp();
        return {
          ...prev,
          submissions: prev.submissions.map((s) =>
            s.id === id
              ? {
                  ...s,
                  status: decision,
                  feedback:
                    decision === 'Approved'
                      ? 'Approved by Ms. Elena Cruz'
                      : 'Rejected — please upload clearer photo proof',
                }
              : s
          ),
          bungaBalance: prev.bungaBalance + awarded,
          bungaEarnedSemester: prev.bungaEarnedSemester + awarded,
          transactions:
            awarded > 0
              ? [
                  {
                    id: `tx-${Date.now()}`,
                    description: `Uswag: ${sub.challengeTitle}`,
                    date: dateStr,
                    points: awarded,
                  },
                  ...prev.transactions,
                ]
              : prev.transactions,
          notifications: [
            {
              id: `notif-${Date.now()}`,
              title:
                decision === 'Approved'
                  ? `+${awarded} Bunga Points Credited`
                  : `Submission Needs Update: ${sub.challengeTitle}`,
              body:
                decision === 'Approved'
                  ? `Your ${sub.challengeTitle} submission was approved.`
                  : 'Coordinator asked for clearer photo verification.',
              timestamp: stamp,
              unread: true,
              kind: decision === 'Approved' ? 'reward' : 'challenge',
            },
            ...prev.notifications,
          ],
        };
      });
      showToast(
        decision === 'Approved'
          ? 'Submission approved and Bunga points awarded!'
          : 'Submission marked as rejected.',
        decision === 'Approved' ? 'success' : 'info'
      );
    },
    [showToast]
  );

  const createChallenge = useCallback(
    (input: Omit<UswagChallenge, 'id' | 'joinedCount' | 'actionLabel'>) => {
      const created: UswagChallenge = {
        ...input,
        id: `ch-${Date.now()}`,
        joinedCount: 1,
        actionLabel: 'Join & Submit',
      };
      setState((prev) => ({
        ...prev,
        challenges: [created, ...prev.challenges],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            title: `New Uswag Challenge: ${created.title}`,
            body: `Earn +${created.points} Bunga points · ${created.deadlineLabel}`,
            timestamp: formatNowStamp(),
            unread: true,
            kind: 'challenge',
          },
          ...prev.notifications,
        ],
      }));
      showToast(`Published new challenge "${created.title}".`, 'success');
    },
    [showToast]
  );

  const requestMarketExchange = useCallback(
    (listingId: string) => {
      setState((prev) => {
        const listing = prev.marketListings.find((l) => l.id === listingId);
        if (!listing) return prev;
        return {
          ...prev,
          marketListings: prev.marketListings.map((l) =>
            l.id === listingId ? { ...l, status: 'Reserved' } : l
          ),
          marketExchanges: [
            {
              id: `ex-${Date.now()}`,
              listingTitle: listing.title,
              partner: listing.sellerName,
              status: 'Reserved',
              date: formatToday(),
            },
            ...prev.marketExchanges,
          ],
        };
      });
      showToast('Exchange request sent to seller and added to My Exchanges!', 'success');
    },
    [showToast]
  );

  const createMarketListing = useCallback(
    (input: {
      title: string;
      category: MarketListing['category'];
      priceLabel: string;
      description: string;
      pickupLocation: string;
      image?: string;
    }) => {
      const catLabels: Record<MarketListing['category'], string> = {
        glass: 'Glass',
        paper: 'Paper',
        plastic: 'Plastic',
        metal: 'Metal',
      };
      const defaultImgs: Record<MarketListing['category'], string> = {
        glass: '/images/glass-jars.jpg',
        paper: '/images/cardboard-boxes.jpg',
        plastic: '/images/pet-bottles.jpg',
        metal: '/images/eco-tumbler.jpg',
      };
      const listing: MarketListing = {
        id: `mkt-${Date.now()}`,
        title: input.title.trim(),
        category: input.category,
        categoryLabel: catLabels[input.category],
        status: 'Pending Approval',
        priceLabel: input.priceLabel.trim() || 'Free / Swap',
        description: input.description.trim() || 'Clean reusable material ready for SONHS eco-projects.',
        sellerName: currentUser.name,
        sellerSection: currentUser.schoolSection,
        pickupLocation: input.pickupLocation.trim() || 'SONHS Covered Court',
        image: input.image || defaultImgs[input.category],
      };
      setState((prev) => ({
        ...prev,
        marketListings: [listing, ...prev.marketListings],
      }));
      showToast('Listing submitted for moderator approval.', 'success');
    },
    [currentUser.name, currentUser.schoolSection, showToast]
  );

  const approveMarketListing = useCallback(
    (id: string, approved: boolean) => {
      setState((prev) => ({
        ...prev,
        marketListings: approved
          ? prev.marketListings.map((l) => (l.id === id ? { ...l, status: 'Available' } : l))
          : prev.marketListings.filter((l) => l.id !== id),
      }));
      showToast(approved ? 'Listing approved and published in Market.' : 'Listing removed.', 'info');
    },
    [showToast]
  );

  const redeemReward = useCallback(
    (rewardId: string): boolean => {
      const reward = state.rewards.find((r) => r.id === rewardId);
      if (!reward) return false;
      if (state.bungaBalance < reward.cost) {
        showToast(
          `You need ${reward.cost - state.bungaBalance} more Bunga points for ${reward.name}.`,
          'error'
        );
        return false;
      }
      if (reward.stock <= 0) {
        showToast(`${reward.name} is currently out of stock.`, 'error');
        return false;
      }
      const dateStr = formatToday();
      setState((prev) => ({
        ...prev,
        bungaBalance: prev.bungaBalance - reward.cost,
        bungaRedeemedTotal: prev.bungaRedeemedTotal + reward.cost,
        rewards: prev.rewards.map((r) =>
          r.id === rewardId ? { ...r, stock: Math.max(0, r.stock - 1) } : r
        ),
        transactions: [
          {
            id: `tx-${Date.now()}`,
            description: `Redeemed: ${reward.name}`,
            date: dateStr,
            points: -reward.cost,
          },
          ...prev.transactions,
        ],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            title: `Reward Redeemed: ${reward.name}`,
            body: `Show your student ID at the SONHS Eco-Booth to claim (${reward.cost} pts).`,
            timestamp: formatNowStamp(),
            unread: true,
            kind: 'reward',
          },
          ...prev.notifications,
        ],
      }));
      showToast(`Redeemed ${reward.name} for ${reward.cost} Bunga pts!`, 'success');
      return true;
    },
    [state.bungaBalance, state.rewards, showToast]
  );

  const recordManualAdjustment = useCallback(
    ({ student, points, reason }: { student: string; points: number; reason: string }) => {
      const dateStr = formatToday();
      setState((prev) => ({
        ...prev,
        bungaBalance: Math.max(0, prev.bungaBalance + points),
        bungaEarnedSemester:
          points > 0 ? prev.bungaEarnedSemester + points : prev.bungaEarnedSemester,
        transactions: [
          {
            id: `tx-${Date.now()}`,
            description: `Coordinator Adjustment: ${reason || 'Eco-Contribution'}`,
            date: dateStr,
            points,
          },
          ...prev.transactions,
        ],
        bungaAuditLogs: [
          {
            id: `aud-${Date.now()}`,
            student,
            points,
            reason: reason || 'Manual coordinator adjustment',
            moderator: 'Ms. Elena Cruz',
            date: dateStr,
          },
          ...prev.bungaAuditLogs,
        ],
      }));
      showToast(`Manual adjustment (${points >= 0 ? `+${points}` : points} pts) logged with audit trail.`, 'success');
    },
    [showToast]
  );

  const addMapPin = useCallback(
    (pin: Omit<MapPinItem, 'id' | 'x' | 'y'>) => {
      const created: MapPinItem = {
        ...pin,
        id: `pin-${Date.now()}`,
        x: 220 + Math.floor(Math.random() * 200),
        y: 100 + Math.floor(Math.random() * 100),
      };
      setState((prev) => ({
        ...prev,
        mapPins: [...prev.mapPins, created],
      }));
      showToast(`Added "${created.title}" to Agihan map.`, 'success');
    },
    [showToast]
  );

  const pledgeDuyog = useCallback(
    (campaignId: string) => {
      setState((prev) => ({
        ...prev,
        duyogCampaigns: prev.duyogCampaigns.map((c) =>
          c.id === campaignId
            ? {
                ...c,
                pledged: c.joined ? c.pledged : Math.min(c.goal, c.pledged + 1),
                joined: true,
              }
            : c
        ),
      }));
      showToast('Thank you! Your volunteer pledge has been recorded.', 'success');
    },
    [showToast]
  );

  const addDuyogCampaign = useCallback(
    (campaign: Omit<DuyogCampaign, 'id' | 'pledged' | 'featured'>) => {
      const created: DuyogCampaign = {
        ...campaign,
        id: `duyog-${Date.now()}`,
        pledged: 1,
        featured: false,
      };
      setState((prev) => ({
        ...prev,
        duyogCampaigns: [...prev.duyogCampaigns, created],
      }));
      showToast(`Campaign "${created.title}" created.`, 'success');
    },
    [showToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
    showToast('All notifications marked as read.', 'info');
  }, [showToast]);

  const broadcastAnnouncement = useCallback(
    ({ title, body }: { title: string; body: string }) => {
      setState((prev) => ({
        ...prev,
        notifications: [
          {
            id: `notif-${Date.now()}`,
            title: title.trim(),
            body: body.trim(),
            timestamp: formatNowStamp(),
            unread: true,
            kind: 'announcement',
          },
          ...prev.notifications,
        ],
      }));
      showToast('Announcement published to Pagpukaw notifications.', 'success');
    },
    [showToast]
  );

  const updateUserRoleOrStatus = useCallback(
    (userId: string, role: UserRole, status: UsabUser['status']) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, role, status } : u)),
      }));
      showToast('User permissions updated.', 'success');
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    setState(INITIAL_USAB_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast('Pilot demonstration data reset to defaults.', 'info');
  }, [showToast]);

  return (
    <UsabContext.Provider
      value={{
        state,
        currentUser,
        unreadCount,
        pendingModerationCount,
        showToast,
        signIn,
        registerUser,
        updateProfile,
        updatePreferences,
        addScanResult,
        reportMisclassification,
        resolvePagIlaReport,
        submitChallengeProof,
        decideSubmission,
        createChallenge,
        requestMarketExchange,
        createMarketListing,
        approveMarketListing,
        redeemReward,
        recordManualAdjustment,
        addMapPin,
        pledgeDuyog,
        addDuyogCampaign,
        markNotificationRead,
        markAllNotificationsRead,
        broadcastAnnouncement,
        updateUserRoleOrStatus,
        resetDemoData,
      }}
    >
      {children}

      {/* Accessible Non-Blocking Toast Stack */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-lg border shadow-md bg-surface-container-lowest ${
              t.variant === 'error'
                ? 'border-error text-on-surface'
                : t.variant === 'info'
                ? 'border-outline-variant text-on-surface'
                : 'border-primary text-on-surface'
            }`}
          >
            {t.variant === 'error' ? (
              <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
            ) : t.variant === 'info' ? (
              <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p className="font-body text-body-sm text-on-surface flex-1">{t.text}</p>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss message"
              className="text-on-surface-variant hover:text-on-surface shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </UsabContext.Provider>
  );
}

export function useUsab() {
  const ctx = useContext(UsabContext);
  if (!ctx) {
    throw new Error('useUsab must be used within UsabProvider');
  }
  return ctx;
}
