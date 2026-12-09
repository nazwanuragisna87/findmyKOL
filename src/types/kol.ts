export type Platform = 'Instagram' | 'TikTok' | 'YouTube';

export type Category =
  | 'Beauty'
  | 'Fashion'
  | 'Lifestyle'
  | 'Gaming'
  | 'Food'
  | 'Travel'
  | 'Education'
  | 'Technology'
  | 'Entertainment'
  | 'Fitness'
  | 'Finance';

export type DataStatus = 'Verified Public Data' | 'Simulated Data' | 'Last Updated';

export type RegionGroup = 'Indonesia' | 'Asia' | 'International';

export type CollaborationStatus =
  | 'Shortlisted'
  | 'Contacted'
  | 'Negotiation'
  | 'Collaborating'
  | 'Completed';

export type SentimentLabel = 'Positive' | 'Neutral' | 'Negative';

export interface CommentSample {
  id: string;
  author: string;
  text: string;
  sentiment: SentimentLabel;
  likes: number;
  date: string;
}

export interface ContentPost {
  id: string;
  title: string;
  platform: Platform;
  date: string;
  likes: number | null;
  comments: number | null;
  views: number | null;
  engagementRate: number | null;
}

export interface MonthlyPerformance {
  month: string;
  engagementRate: number;
  reach: number;
  impressions: number;
  followersGain: number;
}

export interface CredibilityIndicator {
  label: string;
  status: 'Consistent Pattern' | 'Potential Risk' | 'Suspicious Pattern';
  detail: string;
}

export interface KOLProfile {
  id: string;
  name: string;
  username: string;
  country: string;
  countryCode: string;
  flag: string;
  region: RegionGroup;
  primaryPlatform: Platform;
  platforms: Platform[];
  category: Category;
  subNiches: string[];
  followers: number;
  engagementRate: number | null;
  avgLikes: number | null;
  avgComments: number | null;
  avgViews: number | null;
  audienceLocation: string;
  audienceDemographics: {
    ageGroup: string;
    genderSplit: string;
    topCities: string[];
  };
  dataStatus: DataStatus;
  dataSourceNote: string;
  lastUpdated: string;
  bio: string;
  avatarUrl?: string;
  portraitStyle?: {
    gender: 'male' | 'female';
    skin: string;
    hair: string;
    shirt: string;
    glasses?: boolean;
  };
  avatarBg: string;
  avatarAccent: string;
  estimatedRateUsd: number | null;
  authenticityScore: number;
  suspiciousAudiencePct: number;
  credibilityIndicators: CredibilityIndicator[];
  sentiment: {
    totalAnalyzed: number;
    positivePct: number;
    neutralPct: number;
    negativePct: number;
  };
  sampleComments: CommentSample[];
  recentContent: ContentPost[];
  monthlyTrend: MonthlyPerformance[];
  contactEmail: string;
}

export interface DiscoveryFilters {
  search: string;
  regionTab: 'All' | 'Indonesia' | 'International';
  country: string;
  platform: 'All' | Platform;
  category: 'All' | Category;
  followersRange: 'All' | 'Nano' | 'Micro' | 'Macro' | 'Mega';
  minEngagement: number;
  audienceLocation: string;
  demographic: string;
  sortBy: 'followers' | 'engagement' | 'match' | 'alphabetical';
}

export interface CampaignCriteria {
  campaignName: string;
  objective: string;
  targetAudience: string;
  targetCountry: string;
  platform: 'All' | Platform;
  category: 'All' | Category;
  targetFollowersMin: number;
  targetFollowersMax: number;
  minEngagementRate: number;
}

export interface MatchBreakdown {
  kolId: string;
  totalScore: number;
  nicheScore: number;
  audienceScore: number;
  platformScore: number;
  engagementScore: number;
  geoScore: number;
}

export interface CollaborationHistoryItem {
  id: string;
  date: string;
  action: string;
  note: string;
}

export interface CollaborationRecord {
  kolId: string;
  status: CollaborationStatus;
  campaignName: string;
  contactDate: string;
  contactInfo: string;
  notes: string;
  history: CollaborationHistoryItem[];
}

export interface UserAccount {
  fullName: string;
  email: string;
  organization: string;
  role: string;
  notifications: {
    campaignAlerts: boolean;
    credibilityWarnings: boolean;
    weeklyDigest: boolean;
    collaborationUpdates: boolean;
  };
}

export interface ContactInfoConfig {
  email: string;
  instagram: string;
  office: string;
}

export type AppRoute =
  | 'landing'
  | 'login'
  | 'register'
  | 'dashboard'
  | 'discovery'
  | 'profile'
  | 'performance'
  | 'credibility'
  | 'sentiment'
  | 'fake-audience'
  | 'matching'
  | 'shortlist'
  | 'collaboration'
  | 'monitoring'
  | 'reports'
  | 'settings';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}
