import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GLOBAL_KOL_DATABASE } from '../../data/kolDatabase';
import { KOLProfile, Platform, SentimentLabel } from '../../types/kol';
import {
  formatCompactNumber,
  formatEngagement,
  generateSimulatedProfileForUsername,
} from '../../utils/kolAnalytics';
import { CreatorAvatar } from '../common/CreatorAvatar';
import { KoalaLoadingState } from '../common/KoalaMascot';

interface SharedAnalyticsProps {
  selectedKol: KOLProfile;
  onSelectKol: (kol: KOLProfile) => void;
}

const CreatorSelectorHeader: React.FC<{
  title: string;
  subtitle: string;
  selectedKol: KOLProfile;
  onSelectKol: (kol: KOLProfile) => void;
  showUsernameSearch?: boolean;
  onAnalyzeUsername?: (username: string, platform: Platform) => void;
}> = ({
  title,
  subtitle,
  selectedKol,
  onSelectKol,
  showUsernameSearch = false,
  onAnalyzeUsername,
}) => {
  const [usernameInput, setUsernameInput] = useState(selectedKol.username);
  const [platformInput, setPlatformInput] = useState<Platform>(selectedKol.primaryPlatform);

  useEffect(() => {
    setUsernameInput(selectedKol.username);
    setPlatformInput(selectedKol.primaryPlatform);
  }, [selectedKol]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAnalyzeUsername && usernameInput.trim()) {
      onAnalyzeUsername(usernameInput.trim(), platformInput);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#223D32]">{title}</h1>
          <p className="text-sm text-[#263329]/70 mt-0.5">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <label className="text-xs font-semibold text-[#6F874B] whitespace-nowrap">
            Select Creator:
          </label>
          <select
            value={
              GLOBAL_KOL_DATABASE.some((k) => k.id === selectedKol.id)
                ? selectedKol.id
                : 'custom'
            }
            onChange={(e) => {
              const found = GLOBAL_KOL_DATABASE.find((k) => k.id === e.target.value);
              if (found) onSelectKol(found);
            }}
            className="px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-xs font-semibold text-[#223D32]"
          >
            {!GLOBAL_KOL_DATABASE.some((k) => k.id === selectedKol.id) && (
              <option value="custom">Simulated: {selectedKol.username}</option>
            )}
            {GLOBAL_KOL_DATABASE.map((k) => (
              <option key={k.id} value={k.id}>
                {k.flag} {k.name} ({k.username})
              </option>
            ))}
          </select>
        </div>
      </div>

      {showUsernameSearch && (
        <form
          onSubmit={handleSubmit}
          className="pt-4 border-t border-[#E6EDDC] flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#6F874B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Enter any influencer @username (e.g., @jeromepolin or @brand_creator)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm focus:outline-none focus:border-[#315C35]"
            />
          </div>
          <select
            value={platformInput}
            onChange={(e) => setPlatformInput(e.target.value as Platform)}
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-xs font-semibold text-[#223D32]"
          >
            <option value="Instagram">Instagram</option>
            <option value="TikTok">TikTok</option>
            <option value="YouTube">YouTube</option>
          </select>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            Analyze
          </button>
        </form>
      )}
    </div>
  );
};

// ================= 1. PERFORMANCE ANALYTICS =================
export const PerformanceAnalyticsView: React.FC<SharedAnalyticsProps> = ({
  selectedKol,
  onSelectKol,
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyzeUsername = (username: string, platform: Platform) => {
    setIsAnalyzing(true);
    const clean = username.toLowerCase().replace(/^@/, '');
    const match = GLOBAL_KOL_DATABASE.find(
      (k) =>
        k.username.toLowerCase().replace(/^@/, '') === clean ||
        k.name.toLowerCase() === clean
    );

    setTimeout(() => {
      if (match) {
        onSelectKol(match);
      } else {
        onSelectKol(generateSimulatedProfileForUsername(username, platform));
      }
      setIsAnalyzing(false);
    }, 950);
  };

  return (
    <div className="space-y-6">
      <CreatorSelectorHeader
        title="Performance Analytics"
        subtitle="Enter an influencer username to inspect engagement rate, content reach, and historical trends."
        selectedKol={selectedKol}
        onSelectKol={onSelectKol}
        showUsernameSearch
        onAnalyzeUsername={handleAnalyzeUsername}
      />

      {isAnalyzing ? (
        <KoalaLoadingState
          title={`Analyzing ${selectedKol.username}...`}
          subtitle="Koala is aggregating content engagement, views velocity, and historical consistency."
        />
      ) : (
        <motion.div
          key={selectedKol.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-6"
        >
          {/* Active KOL Banner */}
          <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4">
              <CreatorAvatar
                name={selectedKol.name}
                bg={selectedKol.avatarBg}
                accent={selectedKol.avatarAccent}
                flag={selectedKol.flag}
                size="md"
              />
              <div>
                <h2 className="font-display text-xl font-bold text-[#223D32]">
                  {selectedKol.name} ({selectedKol.username})
                </h2>
                <p className="text-xs text-[#6F874B]">
                  {selectedKol.country} · {selectedKol.primaryPlatform} · {selectedKol.category}
                </p>
              </div>
            </div>
            <p className="text-xs text-[#315C35] font-medium inline-flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" />
              {selectedKol.dataStatus} · {selectedKol.lastUpdated}
            </p>
          </div>

          {/* 5 Performance KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { label: 'Total Followers', value: formatCompactNumber(selectedKol.followers) },
              { label: 'Average Likes', value: formatCompactNumber(selectedKol.avgLikes) },
              { label: 'Average Comments', value: formatCompactNumber(selectedKol.avgComments) },
              { label: 'Average Views', value: formatCompactNumber(selectedKol.avgViews) },
              { label: 'Engagement Rate', value: formatEngagement(selectedKol.engagementRate), highlight: true },
            ].map((stat) => (
              <div
                key={stat.label}
                className={`rounded-2xl p-5 border shadow-sm ${
                  stat.highlight
                    ? 'bg-[#E6EDDC]/75 border-[#A5B68C]/50'
                    : 'bg-white border-[#A5B68C]/35'
                }`}
              >
                <p className="text-xs text-[#6F874B] font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-[#223D32] font-mono-tabular mt-1">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-[#223D32] mb-1">
                Content Performance Trend
              </h3>
              <p className="text-xs text-[#263329]/65 mb-4">
                Monthly engagement rate (%) progression
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={selectedKol.monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EDDC" />
                    <XAxis dataKey="month" stroke="#6F874B" fontSize={12} />
                    <YAxis stroke="#6F874B" fontSize={12} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="engagementRate"
                      name="Engagement Rate (%)"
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
              <h3 className="font-display text-lg font-bold text-[#223D32] mb-1">
                Reach vs. Impressions
              </h3>
              <p className="text-xs text-[#263329]/65 mb-4">Monthly estimated exposure</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={selectedKol.monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EDDC" />
                    <XAxis dataKey="month" stroke="#6F874B" fontSize={11} />
                    <YAxis stroke="#6F874B" fontSize={11} tickFormatter={(v) => formatCompactNumber(v)} />
                    <Tooltip />
                    <Bar dataKey="reach" name="Reach" fill="#315C35" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="impressions" name="Impressions" fill="#A5B68C" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Average Content Performance Table */}
          <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm overflow-x-auto">
            <h3 className="font-display text-lg font-bold text-[#223D32] mb-4">
              Average Content Performance
            </h3>
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-[#E6EDDC] text-xs font-semibold text-[#6F874B]">
                  <th className="py-2.5 pr-4">Post / Video</th>
                  <th className="py-2.5 px-3">Platform</th>
                  <th className="py-2.5 px-3 text-right">Likes</th>
                  <th className="py-2.5 px-3 text-right">Comments</th>
                  <th className="py-2.5 px-3 text-right">Views</th>
                  <th className="py-2.5 pl-3 text-right">Engagement Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EDDC] text-sm">
                {selectedKol.recentContent.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3 pr-4 font-medium text-[#223D32]">{c.title}</td>
                    <td className="py-3 px-3 text-xs text-[#263329]/75">{c.platform}</td>
                    <td className="py-3 px-3 text-right font-mono-tabular text-xs">
                      {formatCompactNumber(c.likes)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono-tabular text-xs">
                      {formatCompactNumber(c.comments)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono-tabular text-xs">
                      {formatCompactNumber(c.views)}
                    </td>
                    <td className="py-3 pl-3 text-right font-mono-tabular text-xs font-semibold text-[#315C35]">
                      {formatEngagement(c.engagementRate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// ================= 2. CREDIBILITY CHECK =================
export const CredibilityCheckView: React.FC<SharedAnalyticsProps> = ({
  selectedKol,
  onSelectKol,
}) => {
  return (
    <div className="space-y-6">
      <CreatorSelectorHeader
        title="KOL Credibility Check"
        subtitle="Evaluate engagement consistency, audience characteristics, and potential risk indicators."
        selectedKol={selectedKol}
        onSelectKol={onSelectKol}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm">
          <p className="text-xs text-[#6F874B]">Followers</p>
          <p className="text-2xl font-bold text-[#223D32] font-mono-tabular mt-1">
            {formatCompactNumber(selectedKol.followers)}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm">
          <p className="text-xs text-[#6F874B]">Engagement Rate</p>
          <p className="text-2xl font-bold text-[#315C35] font-mono-tabular mt-1">
            {formatEngagement(selectedKol.engagementRate)}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm">
          <p className="text-xs text-[#6F874B]">Avg Likes / Comments</p>
          <p className="text-2xl font-bold text-[#223D32] font-mono-tabular mt-1">
            {formatCompactNumber(selectedKol.avgLikes)} / {formatCompactNumber(selectedKol.avgComments)}
          </p>
        </div>
        <div className="bg-[#E6EDDC]/75 rounded-2xl p-5 border border-[#A5B68C]/45 shadow-sm">
          <p className="text-xs text-[#315C35] font-medium">Credibility Estimate</p>
          <p className="text-2xl font-bold text-[#223D32] font-mono-tabular mt-1">
            {selectedKol.authenticityScore}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#223D32] mb-1">
            Engagement Consistency Check
          </h2>
          <p className="text-xs text-[#263329]/65 mb-4">
            Evaluating stability across recent monthly snapshots
          </p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={selectedKol.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EDDC" />
                <XAxis dataKey="month" stroke="#6F874B" fontSize={12} />
                <YAxis stroke="#6F874B" fontSize={12} />
                <Tooltip />
                <Bar
                  dataKey="engagementRate"
                  name="Engagement Rate (%)"
                  fill="#6F874B"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-bold text-[#223D32]">
            Audience Characteristics
          </h2>
          <div className="space-y-3 text-sm">
            <div className="p-3.5 rounded-xl bg-[#F7F7F0]">
              <p className="text-xs text-[#6F874B]">Primary Age & Gender</p>
              <p className="font-semibold text-[#223D32] mt-0.5">
                {selectedKol.audienceDemographics.ageGroup} · {selectedKol.audienceDemographics.genderSplit}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F7F7F0]">
              <p className="text-xs text-[#6F874B]">Geographic Distribution</p>
              <p className="font-medium text-[#223D32] mt-0.5">{selectedKol.audienceLocation}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F7F7F0]">
              <p className="text-xs text-[#6F874B]">Top Cities</p>
              <p className="font-medium text-[#223D32] mt-0.5">
                {selectedKol.audienceDemographics.topCities.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Suspicious Engagement Indicators */}
      <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-4">
        <h2 className="font-display text-lg font-bold text-[#223D32]">
          Suspicious Engagement & Credibility Indicators
        </h2>
        <div className="divide-y divide-[#E6EDDC]">
          {selectedKol.credibilityIndicators.map((ind) => (
            <div key={ind.label} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-start gap-3">
                {ind.status === 'Consistent Pattern' ? (
                  <CheckCircle2 className="w-5 h-5 text-[#315C35] shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-[#B85D43] shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-sm font-semibold text-[#223D32]">{ind.label}</p>
                  <p className="text-xs text-[#263329]/75 mt-0.5">{ind.detail}</p>
                </div>
              </div>
              <span
                className={`text-xs font-semibold whitespace-nowrap ${
                  ind.status === 'Consistent Pattern' ? 'text-[#315C35]' : 'text-[#B85D43]'
                }`}
              >
                {ind.status}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-[#F7F7F0] p-4 border border-[#A5B68C]/35 text-xs text-[#263329]/80 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#315C35] shrink-0 mt-0.5" />
          <p>
            <strong>Transparency Note:</strong> Results above are estimations derived from available public benchmarks and simulated engagement patterns ({selectedKol.dataStatus}). Indicators flagged as &ldquo;Potential Risk&rdquo; or &ldquo;Suspicious Pattern&rdquo; are signals for further human review, not definitive proof of fake followers.
          </p>
        </div>
      </div>
    </div>
  );
};

// ================= 3. SENTIMENT ANALYSIS =================
export const SentimentAnalysisView: React.FC<SharedAnalyticsProps> = ({
  selectedKol,
  onSelectKol,
}) => {
  const [filterSentiment, setFilterSentiment] = useState<'All' | SentimentLabel>('All');

  const donutData = [
    { name: 'Positive', value: selectedKol.sentiment.positivePct, color: '#315C35' },
    { name: 'Neutral', value: selectedKol.sentiment.neutralPct, color: '#A5B68C' },
    { name: 'Negative', value: selectedKol.sentiment.negativePct, color: '#B85D43' },
  ];

  const comments = selectedKol.sampleComments.filter(
    (c) => filterSentiment === 'All' || c.sentiment === filterSentiment
  );

  return (
    <div className="space-y-6">
      <CreatorSelectorHeader
        title="Sentiment Analysis"
        subtitle="Understand audience perception across comments with Positive, Neutral, and Negative breakdowns."
        selectedKol={selectedKol}
        onSelectKol={onSelectKol}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Donut Chart + Metrics */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#223D32]">
              Comment Sentiment Breakdown
            </h2>
            <p className="text-xs text-[#263329]/65 mt-0.5">
              Total Comments Analyzed:{' '}
              <strong className="font-mono-tabular text-[#223D32]">
                {selectedKol.sentiment.totalAnalyzed.toLocaleString('en-US')}
              </strong>{' '}
              ({selectedKol.dataStatus})
            </p>
          </div>

          <div className="h-60 my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={3}
                >
                  {donutData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Positive Sentiment', pct: selectedKol.sentiment.positivePct, color: '#315C35' },
              { label: 'Neutral Sentiment', pct: selectedKol.sentiment.neutralPct, color: '#A5B68C' },
              { label: 'Negative Sentiment', pct: selectedKol.sentiment.negativePct, color: '#B85D43' },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-[#223D32]">{row.label}</span>
                  <span className="font-mono-tabular font-semibold" style={{ color: row.color }}>
                    {row.pct}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#F7F7F0] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${row.pct}%` }}
                    transition={{ duration: 0.65 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: row.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Comments */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-[#223D32]">
              Sample Audience Comments
            </h2>
            <div className="inline-flex p-1 bg-[#F7F7F0] rounded-xl">
              {(['All', 'Positive', 'Neutral', 'Negative'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFilterSentiment(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    filterSentiment === s
                      ? 'bg-[#315C35] text-white'
                      : 'text-[#263329]/75 hover:text-[#223D32]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#E6EDDC]">
            {comments.map((comment) => (
              <div key={comment.id} className="py-4">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-semibold text-[#223D32]">{comment.author}</span>
                  <span
                    className={`text-xs font-semibold ${
                      comment.sentiment === 'Positive'
                        ? 'text-[#315C35]'
                        : comment.sentiment === 'Negative'
                        ? 'text-[#B85D43]'
                        : 'text-[#6F874B]'
                    }`}
                  >
                    {comment.sentiment} · {comment.date}
                  </span>
                </div>
                <p className="text-sm text-[#263329]/85 leading-relaxed">{comment.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ================= 4. FAKE AUDIENCE DETECTION =================
export const FakeAudienceDetectionView: React.FC<SharedAnalyticsProps> = ({
  selectedKol,
  onSelectKol,
}) => {
  const authenticPct = selectedKol.authenticityScore;
  const suspiciousPct = selectedKol.suspiciousAudiencePct;
  const inactivePct = Math.max(0, Number((100 - authenticPct - suspiciousPct).toFixed(1)));

  const donutData = [
    { name: 'Authentic Audience', value: authenticPct, color: '#315C35' },
    { name: 'Low-Activity / Dormant', value: inactivePct, color: '#A5B68C' },
    { name: 'Suspicious Pattern', value: suspiciousPct, color: '#B85D43' },
  ];

  return (
    <div className="space-y-6">
      <CreatorSelectorHeader
        title="Fake Audience Detection"
        subtitle="Estimate authentic follower distribution vs. suspicious or inactive audience patterns."
        selectedKol={selectedKol}
        onSelectKol={onSelectKol}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm">
          <p className="text-xs text-[#6F874B]">Total Followers</p>
          <p className="text-2xl font-bold text-[#223D32] font-mono-tabular mt-1">
            {formatCompactNumber(selectedKol.followers)}
          </p>
        </div>
        <div className="bg-[#E6EDDC]/75 rounded-2xl p-5 border border-[#A5B68C]/45 shadow-sm">
          <p className="text-xs text-[#315C35] font-medium">Authentic Audience</p>
          <p className="text-2xl font-bold text-[#223D32] font-mono-tabular mt-1">
            {authenticPct}%
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm">
          <p className="text-xs text-[#B85D43] font-medium">Suspicious Pattern</p>
          <p className="text-2xl font-bold text-[#B85D43] font-mono-tabular mt-1">
            {suspiciousPct}%
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm">
          <p className="text-xs text-[#6F874B]">Audience Authenticity Score</p>
          <p className="text-2xl font-bold text-[#223D32] font-mono-tabular mt-1">
            {authenticPct} / 100
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
        <div className="lg:col-span-5 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={donutData}
                dataKey="value"
                nameKey="name"
                innerRadius={62}
                outerRadius={95}
                paddingAngle={3}
              >
                {donutData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {authenticPct >= 88 ? (
                <ShieldCheck className="w-5 h-5 text-[#315C35]" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-[#B85D43]" />
              )}
              <h2 className="font-display text-xl font-bold text-[#223D32]">
                Authenticity Assessment: {authenticPct >= 90 ? 'Strong Quality' : 'Moderate — Review Recommended'}
              </h2>
            </div>
            <p className="text-xs text-[#263329]/70">
              Evaluated for {selectedKol.name} ({selectedKol.username})
            </p>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Estimated Authentic Audience', pct: authenticPct, color: '#315C35' },
              { label: 'Estimated Low-Activity Accounts', pct: inactivePct, color: '#A5B68C' },
              { label: 'Estimated Suspicious Audience Pattern', pct: suspiciousPct, color: '#B85D43' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-[#223D32]">{item.label}</span>
                  <span className="font-mono-tabular font-semibold">{item.pct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#F7F7F0] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#E6EDDC]/70 p-4 border border-[#A5B68C]/40 text-xs text-[#223D32] leading-relaxed">
            <strong>Disclaimer:</strong> Hasil analisis merupakan estimasi berdasarkan data simulasi dan pola audiens, bukan hasil verifikasi identitas pengikut secara langsung.
          </div>
        </div>
      </div>
    </div>
  );
};
