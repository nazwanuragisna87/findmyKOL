import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { GLOBAL_KOL_DATABASE } from './data/kolDatabase';
import {
  AppNotification,
  AppRoute,
  CampaignCriteria,
  CollaborationRecord,
  ContactInfoConfig,
  DiscoveryFilters,
  KOLProfile,
  UserAccount,
} from './types/kol';
import { LandingPage } from './components/landing/LandingPage';
import { WelcomeIntro } from './components/common/WelcomeIntro';
import { AuthView } from './components/auth/AuthView';
import { AppShell } from './components/app/AppShell';
import { DashboardOverview } from './components/app/DashboardOverview';
import { KOLDiscovery } from './components/app/KOLDiscovery';
import { KOLProfileDetail } from './components/app/KOLProfileDetail';
import {
  CredibilityCheckView,
  FakeAudienceDetectionView,
  PerformanceAnalyticsView,
  SentimentAnalysisView,
} from './components/app/AnalyticsViews';
import { KOLMatchingComparison } from './components/app/KOLMatchingComparison';
import {
  CollaborationManagementView,
  ShortlistView,
} from './components/app/ShortlistAndCollaboration';
import {
  CampaignMonitoringView,
  ReportsView,
  SettingsView,
} from './components/app/MonitoringReportsSettings';

const STORAGE_KEYS = {
  user: 'findmykol_user',
  shortlist: 'findmykol_shortlist',
  collaborations: 'findmykol_collaborations',
  contact: 'findmykol_contact_info',
};

const DEFAULT_SHORTLIST = ['kol-jerome-polin', 'kol-tasya-farasya', 'kol-khairul-aming'];

const DEFAULT_COLLABORATIONS: CollaborationRecord[] = [
  {
    kolId: 'kol-jerome-polin',
    status: 'Collaborating',
    campaignName: 'Back-to-Campus EdTech Launch',
    contactDate: '2026-12-01',
    contactInfo: 'management@jeromepolin-partner.example',
    notes: 'YouTube integration brief approved; filming scheduled next week.',
    history: [
      {
        id: 'h1',
        date: '2026-12-01',
        action: 'Stage moved to Collaborating',
        note: 'Signed campaign deliverables agreement.',
      },
      {
        id: 'h2',
        date: '2026-11-24',
        action: 'Initial Outreach',
        note: 'Sent campaign brief and timeline.',
      },
    ],
  },
  {
    kolId: 'kol-tasya-farasya',
    status: 'Negotiation',
    campaignName: 'Botanical Skincare Q1',
    contactDate: '2026-12-03',
    contactInfo: 'business@tasyafarasya.example',
    notes: 'Reviewing Instagram Reels + Story bundle rate card.',
    history: [
      {
        id: 'h3',
        date: '2026-12-03',
        action: 'Stage moved to Negotiation',
        note: 'Received agency quotation.',
      },
    ],
  },
  {
    kolId: 'kol-khairul-aming',
    status: 'Contacted',
    campaignName: 'ASEAN Culinary Series',
    contactDate: '2026-12-05',
    contactInfo: 'collabs@khairulaming.example',
    notes: 'Shared product samples & recipe brief.',
    history: [
      {
        id: 'h4',
        date: '2026-12-05',
        action: 'Contacted Creator',
        note: 'Sent campaign concept deck via email.',
      },
    ],
  },
];

const DEFAULT_DISCOVERY_FILTERS: DiscoveryFilters = {
  search: '',
  regionTab: 'All',
  country: 'All',
  platform: 'All',
  category: 'All',
  followersRange: 'All',
  minEngagement: 0,
  audienceLocation: '',
  demographic: 'All',
  sortBy: 'match',
};

const DEFAULT_CAMPAIGN_CRITERIA: CampaignCriteria = {
  campaignName: 'Eco-Beauty & Lifestyle Launch 2026',
  objective: 'Brand Awareness',
  targetAudience: 'Female 18-34 Jakarta',
  targetCountry: 'Indonesia',
  platform: 'Instagram',
  category: 'Beauty',
  targetFollowersMin: 100000,
  targetFollowersMax: 15000000,
  minEngagementRate: 3.5,
};

const DEFAULT_CONTACT_INFO: ContactInfoConfig = {
  email: 'Set your email (click Edit Info)',
  instagram: 'Set Instagram handle (click Edit Info)',
  office: 'Indonesia — Student Development Team',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [route, setRoute] = useState<AppRoute>('landing');
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    loadFromStorage<UserAccount | null>(STORAGE_KEYS.user, null)
  );
  const [shortlistIds, setShortlistIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.shortlist, DEFAULT_SHORTLIST)
  );
  const [collaborations, setCollaborations] = useState<CollaborationRecord[]>(() =>
    loadFromStorage<CollaborationRecord[]>(
      STORAGE_KEYS.collaborations,
      DEFAULT_COLLABORATIONS
    )
  );
  const [contactInfo, setContactInfo] = useState<ContactInfoConfig>(() =>
    loadFromStorage<ContactInfoConfig>(STORAGE_KEYS.contact, DEFAULT_CONTACT_INFO)
  );

  const [discoveryFilters, setDiscoveryFilters] =
    useState<DiscoveryFilters>(DEFAULT_DISCOVERY_FILTERS);
  const [selectedKol, setSelectedKol] = useState<KOLProfile>(GLOBAL_KOL_DATABASE[0]);
  const [compareIds, setCompareIds] = useState<string[]>([
    'kol-jerome-polin',
    'kol-tasya-farasya',
    'kol-david-gadgetin',
  ]);
  const [campaignCriteria, setCampaignCriteria] = useState<CampaignCriteria>(
    DEFAULT_CAMPAIGN_CRITERIA
  );

  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'n1',
      title: 'Workspace Ready',
      message: 'Explore Indonesian & global KOL analytics, credibility checks, and PDF reports.',
      time: 'Just now',
      read: false,
    },
  ]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.shortlist, JSON.stringify(shortlistIds));
  }, [shortlistIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.collaborations, JSON.stringify(collaborations));
  }, [collaborations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.contact, JSON.stringify(contactInfo));
  }, [contactInfo]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.user);
    }
  }, [currentUser]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route]);

  const pushToast = (msg: string, title = 'Update') => {
    setToastMessage(msg);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title,
        message: msg,
        time: 'Now',
        read: false,
      },
      ...prev.slice(0, 14),
    ]);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3000);
  };

  const handleAuthSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    setRoute('dashboard');
    pushToast(`Signed in as ${user.fullName}.`, 'Session Started');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setRoute('landing');
    pushToast('You have been logged out.', 'Signed Out');
  };

  const handleExploreDashboard = () => {
    if (currentUser) {
      setRoute('dashboard');
    } else {
      setRoute('login');
    }
  };

  const handleLaunchDiscovery = (partial: Partial<DiscoveryFilters>) => {
    setDiscoveryFilters({ ...DEFAULT_DISCOVERY_FILTERS, ...partial });
    setRoute('discovery');
  };

  const handleToggleShortlist = (kol: KOLProfile) => {
    const exists = shortlistIds.includes(kol.id);
    if (exists) {
      setShortlistIds((prev) => prev.filter((id) => id !== kol.id));
      pushToast(`Removed ${kol.name} from your shortlist.`, 'Shortlist Updated');
    } else {
      setShortlistIds((prev) => [kol.id, ...prev]);
      pushToast(`Added ${kol.name} to your shortlist.`, 'Shortlist Saved');
    }
  };

  const handleToggleCompare = (kol: KOLProfile) => {
    const exists = compareIds.includes(kol.id);
    if (exists) {
      setCompareIds((prev) => prev.filter((id) => id !== kol.id));
      pushToast(`Removed ${kol.name} from comparison.`, 'Comparison');
    } else {
      if (compareIds.length >= 4) {
        pushToast('Comparing max 4 KOLs — replaced oldest selection.', 'Comparison');
        setCompareIds((prev) => [...prev.slice(1), kol.id]);
      } else {
        setCompareIds((prev) => [...prev, kol.id]);
        pushToast(`Added ${kol.name} to side-by-side comparison.`, 'Comparison');
      }
    }
  };

  const handleViewProfile = (kol: KOLProfile) => {
    setSelectedKol(kol);
    setRoute('profile');
  };

  const handleAnalyzeKOL = (kol: KOLProfile) => {
    setSelectedKol(kol);
    setRoute('performance');
  };

  const handleMoveToCollaboration = (kol: KOLProfile) => {
    const exists = collaborations.some((r) => r.kolId === kol.id);
    if (!exists) {
      const next: CollaborationRecord = {
        kolId: kol.id,
        status: 'Shortlisted',
        campaignName: campaignCriteria.campaignName,
        contactDate: new Date().toISOString().slice(0, 10),
        contactInfo: kol.contactEmail,
        notes: `Added from Shortlist (${kol.category} · ${kol.country}).`,
        history: [
          {
            id: `h-${Date.now()}`,
            date: new Date().toISOString().slice(0, 10),
            action: 'Added to Pipeline',
            note: 'Moved from Shortlist to Collaboration Management.',
          },
        ],
      };
      setCollaborations((prev) => [next, ...prev]);
      pushToast(`Added ${kol.name} to Collaboration Management.`, 'Pipeline');
    }
    setRoute('collaboration');
  };

  const handleUpsertCollaboration = (record: CollaborationRecord) => {
    setCollaborations((prev) => {
      const exists = prev.some((r) => r.kolId === record.kolId);
      if (exists) {
        return prev.map((r) => (r.kolId === record.kolId ? record : r));
      }
      return [record, ...prev];
    });
    pushToast(`Updated collaboration record (${record.status}).`, 'Collaboration');
  };

  const handleAddCollaborationById = (kolId: string) => {
    const kol = GLOBAL_KOL_DATABASE.find((k) => k.id === kolId);
    if (!kol) return;
    handleMoveToCollaboration(kol);
  };

  const handleQuickSearch = (query: string) => {
    setDiscoveryFilters({ ...DEFAULT_DISCOVERY_FILTERS, search: query });
    setRoute('discovery');
  };

  const handleResetWorkspace = () => {
    setShortlistIds(DEFAULT_SHORTLIST);
    setCollaborations(DEFAULT_COLLABORATIONS);
    pushToast('Reset shortlist and collaboration pipeline to demo defaults.', 'Reset');
  };

  const workspaceUser: UserAccount = currentUser ?? {
    fullName: 'Guest Strategist',
    email: 'guest@findmykol.workspace',
    organization: 'Preview Session',
    role: 'PR Strategist',
    notifications: {
      campaignAlerts: true,
      credibilityWarnings: true,
      weeklyDigest: false,
      collaborationUpdates: true,
    },
  };

  return (
    <>
      <AnimatePresence>
        {showWelcome && (
          <WelcomeIntro onStart={() => setShowWelcome(false)} />
        )}
      </AnimatePresence>

      {route === 'landing' && (
        <LandingPage
          currentUser={currentUser}
          contactInfo={contactInfo}
          onUpdateContactInfo={setContactInfo}
          onNavigateLogin={() => setRoute('login')}
          onNavigateRegister={() => setRoute('register')}
          onExploreDashboard={handleExploreDashboard}
          onLaunchDiscovery={handleLaunchDiscovery}
        />
      )}

      {(route === 'login' || route === 'register') && (
        <AuthView
          mode={route}
          onSwitchMode={(m) => setRoute(m)}
          onBackHome={() => setRoute('landing')}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {route !== 'landing' && route !== 'login' && route !== 'register' && (
        <AppShell
          activeRoute={route}
          onNavigate={(nextRoute) => setRoute(nextRoute)}
          user={workspaceUser}
          onLogout={handleLogout}
          onQuickSearch={handleQuickSearch}
          shortlistCount={shortlistIds.length}
          compareCount={compareIds.length}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {route === 'dashboard' && (
                <DashboardOverview
                  shortlistIds={shortlistIds}
                  onViewProfile={handleViewProfile}
                  onAnalyzeKOL={handleAnalyzeKOL}
                  onNavigate={(r) => setRoute(r)}
                />
              )}

              {route === 'discovery' && (
                <KOLDiscovery
                  filters={discoveryFilters}
                  onChangeFilters={setDiscoveryFilters}
                  shortlistIds={shortlistIds}
                  compareIds={compareIds}
                  onToggleShortlist={handleToggleShortlist}
                  onToggleCompare={handleToggleCompare}
                  onViewProfile={handleViewProfile}
                  onAnalyzeKOL={handleAnalyzeKOL}
                />
              )}

              {route === 'profile' && (
                <KOLProfileDetail
                  kol={selectedKol}
                  isShortlisted={shortlistIds.includes(selectedKol.id)}
                  isCompared={compareIds.includes(selectedKol.id)}
                  onBack={() => setRoute('discovery')}
                  onAnalyze={handleAnalyzeKOL}
                  onToggleShortlist={handleToggleShortlist}
                  onToggleCompare={handleToggleCompare}
                />
              )}

              {route === 'performance' && (
                <PerformanceAnalyticsView
                  selectedKol={selectedKol}
                  onSelectKol={setSelectedKol}
                />
              )}

              {route === 'credibility' && (
                <CredibilityCheckView
                  selectedKol={selectedKol}
                  onSelectKol={setSelectedKol}
                />
              )}

              {route === 'sentiment' && (
                <SentimentAnalysisView
                  selectedKol={selectedKol}
                  onSelectKol={setSelectedKol}
                />
              )}

              {route === 'fake-audience' && (
                <FakeAudienceDetectionView
                  selectedKol={selectedKol}
                  onSelectKol={setSelectedKol}
                />
              )}

              {route === 'matching' && (
                <KOLMatchingComparison
                  criteria={campaignCriteria}
                  onChangeCriteria={setCampaignCriteria}
                  compareIds={compareIds}
                  onToggleCompare={handleToggleCompare}
                  onViewProfile={handleViewProfile}
                  onToggleShortlist={handleToggleShortlist}
                  shortlistIds={shortlistIds}
                />
              )}

              {route === 'shortlist' && (
                <ShortlistView
                  shortlistIds={shortlistIds}
                  onRemoveShortlist={handleToggleShortlist}
                  onCompareKOLs={(ids) => {
                    setCompareIds(ids);
                    setRoute('matching');
                  }}
                  onViewProfile={handleViewProfile}
                  onMoveToCollaboration={handleMoveToCollaboration}
                  onGoDiscovery={() => setRoute('discovery')}
                />
              )}

              {route === 'collaboration' && (
                <CollaborationManagementView
                  records={collaborations}
                  onUpsertRecord={handleUpsertCollaboration}
                  onAddNewRecord={handleAddCollaborationById}
                />
              )}

              {route === 'monitoring' && (
                <CampaignMonitoringView
                  selectedKol={selectedKol}
                  onSelectKol={setSelectedKol}
                  campaignName={campaignCriteria.campaignName}
                />
              )}

              {route === 'reports' && (
                <ReportsView
                  selectedKol={selectedKol}
                  onSelectKol={setSelectedKol}
                  criteria={campaignCriteria}
                  collaborations={collaborations}
                  onReportDownloaded={(name) =>
                    pushToast(`Downloaded PDF report for ${name}.`, 'Report Exported')
                  }
                />
              )}

              {route === 'settings' && (
                <SettingsView
                  user={workspaceUser}
                  onUpdateUser={(next) => {
                    setCurrentUser(next);
                    pushToast('Account profile updated.', 'Settings Saved');
                  }}
                  onLogout={handleLogout}
                  onResetWorkspace={handleResetWorkspace}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </AppShell>
      )}

      {/* Subtle Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 right-5 z-50 bg-[#223D32] text-white px-4 py-3 rounded-2xl shadow-xl border border-[#A5B68C]/35 flex items-center gap-2.5 text-xs font-medium max-w-sm"
          >
            <CheckCircle2 className="w-4 h-4 text-[#A5B68C] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
