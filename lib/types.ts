export type UserRole = 'Student' | 'Moderator' | 'Admin';

export interface UsabUser {
  id: string;
  name: string;
  email: string;
  schoolSection: string;
  studentId: string;
  role: UserRole;
  status: 'Active' | 'Suspended';
  avatar: string;
  streakDays: number;
  wasteDivertedKg: number;
  orgLabel: string;
}

export interface WasteScanItem {
  id: string;
  itemName: string;
  material: string;
  category: 'Recyclable' | 'Biodegradable' | 'Non-Recyclable' | 'Special Waste';
  binLabel: string;
  biodegradability: 'Biodegradable' | 'Non-Biodegradable';
  recyclableNote: string;
  biodegradableNote: string;
  instructions: string[];
  educationalNote: string;
  confidence: number;
  date: string;
  imageUrl?: string;
}

export interface PagIlaReport {
  id: string;
  reportedItem: string;
  aiPrediction: string;
  studentSuggestion: string;
  note: string;
  status: 'Pending' | 'Corrected' | 'Dismissed';
  reportedBy: string;
  date: string;
}

export interface UswagChallenge {
  id: string;
  title: string;
  category: 'campus' | 'community' | 'segregation';
  points: number;
  description: string;
  joinedCount: number;
  deadlineLabel: string;
  image: string;
  actionLabel: 'Submit Proof' | 'Join & Submit';
}

export interface UswagSubmission {
  id: string;
  challengeId: string;
  challengeTitle: string;
  studentName: string;
  studentSection: string;
  submittedDate: string;
  status: 'Pending Review' | 'Approved' | 'Rejected';
  feedback: string;
  rewardPoints: number;
  photoUrl: string;
  note: string;
}

export interface MarketListing {
  id: string;
  title: string;
  category: 'glass' | 'paper' | 'plastic' | 'metal';
  categoryLabel: string;
  status: 'Available' | 'Reserved' | 'Pending Approval' | 'Completed';
  priceLabel: string;
  description: string;
  sellerName: string;
  sellerSection: string;
  pickupLocation: string;
  image: string;
}

export interface MarketExchange {
  id: string;
  listingTitle: string;
  partner: string;
  status: 'Reserved' | 'Completed';
  date: string;
}

export interface MapPinItem {
  id: string;
  title: string;
  shortTitle: string;
  category: 'recyclable' | 'biodegradable' | 'special';
  status: string;
  desc: string;
  distance: string;
  acceptsSummary: string;
  cats: string[];
  x: number;
  y: number;
}

export interface DuyogCampaign {
  id: string;
  tag: string;
  title: string;
  description: string;
  lead: string;
  pledged: number;
  goal: number;
  unitLabel: string;
  image?: string;
  featured?: boolean;
  joined?: boolean;
}

export interface RewardItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  stock: number;
  image?: string;
  icon?: 'utensils' | 'award' | 'recycle';
}

export interface BungaTransaction {
  id: string;
  description: string;
  date: string;
  points: number;
}

export interface BungaAuditEntry {
  id: string;
  student: string;
  points: number;
  reason: string;
  moderator: string;
  date: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  unread: boolean;
  kind: 'announcement' | 'reward' | 'challenge' | 'approved';
}

export interface ProfilePreferences {
  challengeReminders: boolean;
  bungaRewardAlerts: boolean;
  showSectionRecognition: boolean;
}

export interface UsabState {
  currentUserId: string;
  users: UsabUser[];
  bungaBalance: number;
  bungaEarnedSemester: number;
  bungaRedeemedTotal: number;
  scanHistory: WasteScanItem[];
  pagIlaReports: PagIlaReport[];
  challenges: UswagChallenge[];
  submissions: UswagSubmission[];
  marketListings: MarketListing[];
  marketExchanges: MarketExchange[];
  mapPins: MapPinItem[];
  duyogCampaigns: DuyogCampaign[];
  rewards: RewardItem[];
  transactions: BungaTransaction[];
  bungaAuditLogs: BungaAuditEntry[];
  notifications: NotificationItem[];
  preferences: ProfilePreferences;
}
