import React, { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Download,
  FileText,
  LogOut,
  RotateCcw,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GLOBAL_KOL_DATABASE } from '../../data/kolDatabase';
import {
  CampaignCriteria,
  CollaborationRecord,
  KOLProfile,
  UserAccount,
} from '../../types/kol';
import {
  calculateMatchScore,
  exportKOLReportPDF,
  formatCompactNumber,
  formatEngagement,
} from '../../utils/kolAnalytics';
import { CreatorAvatar } from '../common/CreatorAvatar';

// ================= CAMPAIGN MONITORING VIEW =================
interface CampaignMonitoringProps {
  selectedKol: KOLProfile;
  onSelectKol: (kol: KOLProfile) => void;
  campaignName: string;
}

export const CampaignMonitoringView: React.FC<CampaignMonitoringProps> = ({
  selectedKol,
  onSelectKol,
  campaignName,
}) => {
  const totalReach = selectedKol.monthlyTrend.reduce((sum, m) => sum + m.reach, 0);
  const totalImpressions = selectedKol.monthlyTrend.reduce(
    (sum, m) => sum + m.impressions,
    0
  );

  const reputationLabel =
    selectedKol.sentiment.positivePct >= 80
      ? 'Strong Positive Reputation'
      : selectedKol.sentiment.positivePct >= 70
      ? 'Healthy Reputation'
      : 'Monitor Sentiment';

  const positiveComments = selectedKol.sampleComments.filter(
    (c) => c.sentiment === 'Positive'
  );
  const negativeComments = selectedKol.sampleComments.filter(
    (c) => c.sentiment === 'Negative'
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#223D32]">
            KOL Reputation & Campaign Monitoring
          </h1>
          <p className="text-sm text-[#263329]/70 mt-0.5">
            Track reputation sentiment, reach, impressions, and post-campaign outcomes for{' '}
            <strong className="text-[#223D32]">{campaignName}</strong>.
          </p>
        </div>

        <select
          value={selectedKol.id}
          onChange={(e) => {
            const found = GLOBAL_KOL_DATABASE.find((k) => k.id === e.target.value);
            if (found) onSelectKol(found);
          }}
          className="px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-xs font-semibold text-[#223D32]"
        >
          {GLOBAL_KOL_DATABASE.map((k) => (
            <option key={k.id} value={k.id}>
              {k.flag} {k.name} ({k.username})
            </option>
          ))}
        </select>
      </div>

      {/* Monitoring KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#E6EDDC]/75 rounded-2xl p-5 border border-[#A5B68C]/45 shadow-sm">
          <p className="text-xs font-medium text-[#315C35]">Reputation Indicator</p>
          <p className="text-lg font-bold text-[#223D32] mt-1">{reputationLabel}</p>
          <p className="text-xs text-[#315C35] font-mono-tabular mt-1">
            {selectedKol.sentiment.positivePct}% positive sentiment
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm">
          <p className="text-xs text-[#6F874B]">6-Month Estimated Reach</p>
          <p className="text-2xl font-bold text-[#223D32] font-mono-tabular mt-1">
            {formatCompactNumber(totalReach)}
          </p>
          <p className="text-xs text-[#263329]/65 mt-1">{selectedKol.dataStatus}</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm">
          <p className="text-xs text-[#6F874B]">Total Impressions</p>
          <p className="text-2xl font-bold text-[#223D32] font-mono-tabular mt-1">
            {formatCompactNumber(totalImpressions)}
          </p>
          <p className="text-xs text-[#263329]/65 mt-1">Cross-content exposure</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm">
          <p className="text-xs text-[#6F874B]">Engagement Benchmark</p>
          <p className="text-2xl font-bold text-[#315C35] font-mono-tabular mt-1">
            {formatEngagement(selectedKol.engagementRate)}
          </p>
          <p className="text-xs text-[#263329]/65 mt-1">
            Avg {formatCompactNumber(selectedKol.avgLikes)} likes
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#223D32] mb-1">
            Campaign Reach & Impressions Trajectory
          </h2>
          <p className="text-xs text-[#263329]/65 mb-4">
            Simulated campaign monitoring trend for {selectedKol.name}
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={selectedKol.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EDDC" />
                <XAxis dataKey="month" stroke="#6F874B" fontSize={12} />
                <YAxis stroke="#6F874B" fontSize={11} tickFormatter={(v) => formatCompactNumber(v)} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="impressions"
                  name="Impressions"
                  stroke="#6F874B"
                  fill="#E6EDDC"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="reach"
                  name="Reach"
                  stroke="#315C35"
                  fill="#A5B68C"
                  fillOpacity={0.35}
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#223D32] mb-1">
            Engagement & Follower Gain
          </h2>
          <p className="text-xs text-[#263329]/65 mb-4">Net audience growth per month</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={selectedKol.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EDDC" />
                <XAxis dataKey="month" stroke="#6F874B" fontSize={12} />
                <YAxis stroke="#6F874B" fontSize={11} tickFormatter={(v) => formatCompactNumber(v)} />
                <Tooltip />
                <Bar
                  dataKey="followersGain"
                  name="Followers Gain"
                  fill="#315C35"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Feedback & Evaluation Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-3">
          <h3 className="font-display text-lg font-bold text-[#223D32] inline-flex items-center gap-2">
            <ThumbsUp className="w-4 h-4 text-[#315C35]" />
            Positive Feedback Highlights
          </h3>
          {positiveComments.map((c) => (
            <div key={c.id} className="p-3.5 rounded-xl bg-[#E6EDDC]/55 text-sm text-[#223D32]">
              <p className="text-xs font-semibold text-[#315C35] mb-0.5">{c.author}</p>
              <p>{c.text}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-3">
          <h3 className="font-display text-lg font-bold text-[#223D32] inline-flex items-center gap-2">
            <ThumbsDown className="w-4 h-4 text-[#B85D43]" />
            Constructive / Negative Feedback
          </h3>
          {negativeComments.map((c) => (
            <div key={c.id} className="p-3.5 rounded-xl bg-[#B85D43]/10 text-sm text-[#263329]">
              <p className="text-xs font-semibold text-[#B85D43] mb-0.5">{c.author}</p>
              <p>{c.text}</p>
            </div>
          ))}
          <div className="pt-2 border-t border-[#E6EDDC] text-xs text-[#263329]/75 flex items-start gap-2">
            <Activity className="w-4 h-4 text-[#315C35] shrink-0 mt-0.5" />
            <p>
              <strong>Collaboration Evaluation Summary:</strong> {selectedKol.name} maintains a{' '}
              {selectedKol.sentiment.positivePct}% positive sentiment score with{' '}
              {selectedKol.authenticityScore}% estimated audience authenticity. Recommended for{' '}
              {selectedKol.category.toLowerCase()} campaigns targeting {selectedKol.country}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ================= REPORTS VIEW =================
interface ReportsViewProps {
  selectedKol: KOLProfile;
  onSelectKol: (kol: KOLProfile) => void;
  criteria: CampaignCriteria;
  collaborations: CollaborationRecord[];
  onReportDownloaded: (kolName: string) => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  selectedKol,
  onSelectKol,
  criteria,
  collaborations,
  onReportDownloaded,
}) => {
  const matchBreakdown = calculateMatchScore(selectedKol, criteria);
  const collab = collaborations.find((r) => r.kolId === selectedKol.id);
  const totalReach = selectedKol.monthlyTrend.reduce((sum, m) => sum + m.reach, 0);

  const handleDownloadPDF = () => {
    exportKOLReportPDF({
      kol: selectedKol,
      matchBreakdown,
      campaignName: criteria.campaignName,
      collaborationStatus: collab?.status,
    });
    onReportDownloaded(selectedKol.name);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#223D32]">
            Campaign & KOL Analysis Reports
          </h1>
          <p className="text-sm text-[#263329]/70 mt-0.5">
            Live executive report generated directly from your selected KOL and campaign evaluation metrics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedKol.id}
            onChange={(e) => {
              const found = GLOBAL_KOL_DATABASE.find((k) => k.id === e.target.value);
              if (found) onSelectKol(found);
            }}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-[#A5B68C]/40 text-xs font-semibold text-[#223D32]"
          >
            {GLOBAL_KOL_DATABASE.map((k) => (
              <option key={k.id} value={k.id}>
                {k.flag} {k.name} ({k.username})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleDownloadPDF}
            className="px-5 py-2.5 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-sm whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Download Report (PDF)
          </button>
        </div>
      </div>

      {/* Live Preview Sheet */}
      <div className="bg-white rounded-3xl border border-[#A5B68C]/35 shadow-sm overflow-hidden">
        <div className="bg-[#223D32] text-white px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <CreatorAvatar
              name={selectedKol.name}
              bg={selectedKol.avatarBg}
              accent={selectedKol.avatarAccent}
              flag={selectedKol.flag}
              size="lg"
            />
            <div>
              <p className="text-xs text-[#A5B68C] font-medium">
                Executive KOL Report · {criteria.campaignName}
              </p>
              <h2 className="font-display text-2xl font-bold text-white">
                {selectedKol.name} ({selectedKol.username})
              </h2>
              <p className="text-xs text-[#E6EDDC]/85 mt-0.5">
                {selectedKol.country} · {selectedKol.primaryPlatform} · {selectedKol.category}
              </p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs text-[#E6EDDC]/75">Data Classification</p>
            <p className="text-sm font-semibold text-white">{selectedKol.dataStatus}</p>
            <p className="text-[11px] text-[#A5B68C]">Updated {selectedKol.lastUpdated}</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          {/* Performance Stats */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#223D32] mb-3 inline-flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#315C35]" />
              01. Performance Statistics
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { label: 'Followers', val: formatCompactNumber(selectedKol.followers) },
                { label: 'Engagement Rate', val: formatEngagement(selectedKol.engagementRate) },
                { label: 'Avg Likes', val: formatCompactNumber(selectedKol.avgLikes) },
                { label: 'Avg Comments', val: formatCompactNumber(selectedKol.avgComments) },
                { label: 'Avg Views', val: formatCompactNumber(selectedKol.avgViews) },
              ].map((m) => (
                <div key={m.label} className="rounded-xl bg-[#F7F7F0] p-3.5 border border-[#E6EDDC]">
                  <p className="text-[11px] text-[#6F874B]">{m.label}</p>
                  <p className="text-lg font-bold text-[#223D32] font-mono-tabular">{m.val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sentiment + Authenticity + Match Score */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-[#F7F7F0] p-5 border border-[#E6EDDC] space-y-2">
              <h4 className="font-display font-bold text-base text-[#223D32]">
                02. Sentiment Analysis
              </h4>
              <p className="text-xs text-[#263329]/70">
                {selectedKol.sentiment.totalAnalyzed} comments analyzed
              </p>
              <div className="space-y-1 text-xs font-medium pt-1">
                <p className="text-[#315C35]">Positive: {selectedKol.sentiment.positivePct}%</p>
                <p className="text-[#6F874B]">Neutral: {selectedKol.sentiment.neutralPct}%</p>
                <p className="text-[#B85D43]">Negative: {selectedKol.sentiment.negativePct}%</p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F7F7F0] p-5 border border-[#E6EDDC] space-y-2">
              <h4 className="font-display font-bold text-base text-[#223D32]">
                03. Audience Authenticity
              </h4>
              <p className="text-2xl font-bold text-[#315C35] font-mono-tabular">
                {selectedKol.authenticityScore}% Authentic
              </p>
              <p className="text-xs text-[#B85D43]">
                Estimated suspicious pattern: {selectedKol.suspiciousAudiencePct}%
              </p>
              <p className="text-[11px] text-[#263329]/70">
                Location: {selectedKol.audienceLocation}
              </p>
            </div>

            <div className="rounded-2xl bg-[#E6EDDC]/70 p-5 border border-[#A5B68C]/40 space-y-2">
              <h4 className="font-display font-bold text-base text-[#223D32]">
                04. KOL Match Score
              </h4>
              <p className="text-2xl font-bold text-[#223D32] font-mono-tabular">
                {matchBreakdown.totalScore}% Match
              </p>
              <p className="text-xs text-[#315C35]">
                Niche {matchBreakdown.nicheScore}% · Platform {matchBreakdown.platformScore}% · Geo {matchBreakdown.geoScore}%
              </p>
              <p className="text-[11px] text-[#263329]/75">
                Campaign: {criteria.campaignName} ({criteria.objective})
              </p>
            </div>
          </div>

          {/* Campaign Monitoring Summary */}
          <div className="rounded-2xl bg-[#F7F7F0] p-5 border border-[#E6EDDC] space-y-2">
            <h4 className="font-display font-bold text-base text-[#223D32] inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#315C35]" />
              05. Campaign Monitoring & Collaboration Summary
            </h4>
            <p className="text-sm text-[#263329]/85 leading-relaxed">
              Estimated 6-month cumulative reach is{' '}
              <strong className="font-mono-tabular">{formatCompactNumber(totalReach)}</strong>.{' '}
              {collab
                ? `Current collaboration pipeline stage: ${collab.status} (last contact: ${collab.contactDate}).`
                : 'Creator is currently not added to active collaboration pipeline.'}
            </p>
            <p className="text-xs text-[#6F874B] pt-1">{selectedKol.dataSourceNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ================= SETTINGS VIEW =================
interface SettingsViewProps {
  user: UserAccount;
  onUpdateUser: (next: UserAccount) => void;
  onLogout: () => void;
  onResetWorkspace: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  user,
  onUpdateUser,
  onLogout,
  onResetWorkspace,
}) => {
  const [form, setForm] = useState<UserAccount>(user);
  const [savedMsg, setSavedMsg] = useState('');
  const [passwordForm, setPasswordForm] = useState({
    current: '',
    next: '',
    confirm: '',
  });
  const [passwordMsg, setPasswordMsg] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(form);
    setSavedMsg('Profile & preferences saved to local storage.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.next.length < 6) {
      setPasswordMsg('New password must be at least 6 characters.');
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      setPasswordMsg('Passwords do not match.');
      return;
    }
    setPasswordMsg('Password updated successfully (simulated session).');
    setPasswordForm({ current: '', next: '', confirm: '' });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#223D32]">Settings</h1>
        <p className="text-sm text-[#263329]/70 mt-0.5">
          Manage your profile, password, notification preferences, and local workspace data.
        </p>
      </div>

      <form
        onSubmit={handleSaveProfile}
        className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-5"
      >
        <h2 className="font-display text-lg font-bold text-[#223D32]">Profile & Account Info</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">Full Name</label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">Organization</label>
            <input
              type="text"
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">Role</label>
            <input
              type="text"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-[#E6EDDC] space-y-3">
          <h3 className="font-display text-base font-bold text-[#223D32]">
            Notification Preferences
          </h3>
          {[
            { key: 'campaignAlerts', label: 'Campaign Performance & Reach Alerts' },
            { key: 'credibilityWarnings', label: 'Credibility Risk & Suspicious Spike Notices' },
            { key: 'collaborationUpdates', label: 'Collaboration Pipeline Stage Updates' },
            { key: 'weeklyDigest', label: 'Weekly Global KOL Digest' },
          ].map((pref) => (
            <label key={pref.key} className="flex items-center justify-between text-sm cursor-pointer">
              <span className="text-[#263329]/85">{pref.label}</span>
              <input
                type="checkbox"
                checked={form.notifications[pref.key as keyof UserAccount['notifications']]}
                onChange={(e) =>
                  setForm({
                    ...form,
                    notifications: {
                      ...form.notifications,
                      [pref.key]: e.target.checked,
                    },
                  })
                }
                className="w-4 h-4 accent-[#315C35]"
              />
            </label>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          {savedMsg ? (
            <span className="text-xs font-medium text-[#315C35] inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {savedMsg}
            </span>
          ) : (
            <span />
          )}
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-sm font-semibold cursor-pointer"
          >
            Save Profile & Preferences
          </button>
        </div>
      </form>

      {/* Password Update */}
      <form
        onSubmit={handlePasswordChange}
        className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-4"
      >
        <h2 className="font-display text-lg font-bold text-[#223D32]">Password Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="password"
            value={passwordForm.current}
            onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
            placeholder="Current password"
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
          />
          <input
            type="password"
            value={passwordForm.next}
            onChange={(e) => setPasswordForm({ ...passwordForm, next: e.target.value })}
            placeholder="New password (6+ chars)"
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
          />
          <input
            type="password"
            value={passwordForm.confirm}
            onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
            placeholder="Confirm new password"
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#315C35]">{passwordMsg}</span>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#E6EDDC] hover:bg-[#D5E2C3] text-[#223D32] text-xs font-semibold cursor-pointer"
          >
            Update Password
          </button>
        </div>
      </form>

      {/* Account Actions */}
      <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold text-[#223D32]">Session & Workspace</h2>
          <p className="text-xs text-[#263329]/70">
            Reset shortlist & collaboration data to defaults or sign out of your current session.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onResetWorkspace}
            className="px-4 py-2 rounded-xl border border-[#A5B68C]/50 text-xs font-semibold text-[#223D32] hover:bg-[#F7F7F0] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="px-4 py-2 rounded-xl bg-[#B85D43] hover:bg-[#9E4931] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
