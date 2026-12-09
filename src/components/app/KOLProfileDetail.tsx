import React, { useState } from 'react';
import {
  ArrowLeft,
  BarChart2,
  Bookmark,
  BookmarkCheck,
  GitCompare,
  Info,
  ShieldCheck,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { KOLProfile } from '../../types/kol';
import { formatCompactNumber, formatEngagement } from '../../utils/kolAnalytics';
import { CreatorAvatar } from '../common/CreatorAvatar';

interface KOLProfileDetailProps {
  kol: KOLProfile;
  isShortlisted: boolean;
  isCompared: boolean;
  onBack: () => void;
  onAnalyze: (kol: KOLProfile) => void;
  onToggleShortlist: (kol: KOLProfile) => void;
  onToggleCompare: (kol: KOLProfile) => void;
}

export const KOLProfileDetail: React.FC<KOLProfileDetailProps> = ({
  kol,
  isShortlisted,
  isCompared,
  onBack,
  onAnalyze,
  onToggleShortlist,
  onToggleCompare,
}) => {
  const [activeTab, setActiveTab] = useState<
    'performance' | 'audience' | 'credibility' | 'content' | 'sentiment'
  >('performance');

  const sentimentData = [
    { name: 'Positive', value: kol.sentiment.positivePct, color: '#315C35' },
    { name: 'Neutral', value: kol.sentiment.neutralPct, color: '#A5B68C' },
    { name: 'Negative', value: kol.sentiment.negativePct, color: '#B85D43' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#223D32] hover:text-[#315C35] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Discovery
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onAnalyze(kol)}
            className="px-4 py-2 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <BarChart2 className="w-3.5 h-3.5" />
            Analyze
          </button>
          <button
            type="button"
            onClick={() => onToggleShortlist(kol)}
            className="px-4 py-2 rounded-xl bg-white border border-[#A5B68C]/50 hover:bg-[#E6EDDC] text-[#223D32] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {isShortlisted ? (
              <>
                <BookmarkCheck className="w-3.5 h-3.5 text-[#315C35]" />
                Shortlisted
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5" />
                Add to Shortlist
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onToggleCompare(kol)}
            className={`px-4 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              isCompared
                ? 'bg-[#223D32] border-[#223D32] text-white'
                : 'bg-white border-[#A5B68C]/50 text-[#223D32] hover:bg-[#E6EDDC]'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
            {isCompared ? 'Added to Compare' : 'Compare'}
          </button>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl border border-[#A5B68C]/35 shadow-sm p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            <CreatorAvatar
              name={kol.name}
              bg={kol.avatarBg}
              accent={kol.avatarAccent}
              flag={kol.flag}
              size="xl"
            />
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#223D32]">
                {kol.name}
              </h1>
              <p className="text-sm text-[#6F874B] font-medium mt-0.5">
                {kol.username} · {kol.country} · {kol.platforms.join(' / ')}
              </p>
              <p className="text-sm text-[#263329]/80 mt-2 max-w-2xl leading-relaxed">
                {kol.bio}
              </p>
              <p className="text-xs text-[#315C35] font-medium mt-2 inline-flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                {kol.dataStatus} · Updated {kol.lastUpdated} — {kol.dataSourceNote}
              </p>
            </div>
          </div>

          <div className="bg-[#E6EDDC]/70 rounded-2xl p-4 border border-[#A5B68C]/35 shrink-0 min-w-[200px]">
            <p className="text-xs text-[#315C35] font-medium">Estimated Authenticity</p>
            <p className="text-3xl font-bold text-[#223D32] font-mono-tabular mt-0.5">
              {kol.authenticityScore}%
            </p>
            <p className="text-xs text-[#263329]/70 mt-1">
              Category: {kol.category}
            </p>
          </div>
        </div>

        {/* Core Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-7 pt-6 border-t border-[#E6EDDC]">
          <div>
            <p className="text-xs text-[#263329]/65">Followers</p>
            <p className="text-xl font-bold text-[#223D32] font-mono-tabular">
              {formatCompactNumber(kol.followers)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#263329]/65">Engagement Rate</p>
            <p className="text-xl font-bold text-[#315C35] font-mono-tabular">
              {formatEngagement(kol.engagementRate)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#263329]/65">Average Likes</p>
            <p className="text-xl font-bold text-[#223D32] font-mono-tabular">
              {formatCompactNumber(kol.avgLikes)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#263329]/65">Average Comments</p>
            <p className="text-xl font-bold text-[#223D32] font-mono-tabular">
              {formatCompactNumber(kol.avgComments)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#263329]/65">Average Views</p>
            <p className="text-xl font-bold text-[#223D32] font-mono-tabular">
              {formatCompactNumber(kol.avgViews)}
            </p>
          </div>
        </div>
      </div>

      {/* Section Navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-[#A5B68C]/35 w-fit">
        {[
          { id: 'performance', label: 'Performance Overview' },
          { id: 'audience', label: 'Audience Insights' },
          { id: 'credibility', label: 'Credibility Overview' },
          { id: 'content', label: 'Recent Content' },
          { id: 'sentiment', label: 'Sentiment Overview' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#315C35] text-white'
                : 'text-[#263329]/75 hover:bg-[#F7F7F0]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'performance' && (
        <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#223D32] mb-1">
            Performance Overview (6 Months)
          </h2>
          <p className="text-xs text-[#263329]/65 mb-5">
            Monthly engagement rate (%) and content reach trend
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={kol.monthlyTrend}>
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
      )}

      {activeTab === 'audience' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
            <p className="text-xs font-semibold text-[#6F874B] mb-2">Audience Location</p>
            <p className="text-sm font-medium text-[#223D32] leading-relaxed">
              {kol.audienceLocation}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
            <p className="text-xs font-semibold text-[#6F874B] mb-2">Age & Gender Demographics</p>
            <p className="text-base font-bold text-[#223D32] mb-1">
              {kol.audienceDemographics.ageGroup}
            </p>
            <p className="text-sm text-[#263329]/80">{kol.audienceDemographics.genderSplit}</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
            <p className="text-xs font-semibold text-[#6F874B] mb-2">Top Audience Cities</p>
            <p className="text-sm font-medium text-[#223D32]">
              {kol.audienceDemographics.topCities.join(' · ')}
            </p>
            <p className="text-xs text-[#263329]/65 mt-2">
              Sub-niches: {kol.subNiches.join(', ')}
            </p>
          </div>
        </div>
      )}

      {activeTab === 'credibility' && (
        <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-[#223D32]">
                Credibility Overview
              </h2>
              <p className="text-xs text-[#263329]/65">
                Estimated indicators based on available & simulated audience patterns.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315C35]">
              <ShieldCheck className="w-4 h-4" />
              {kol.authenticityScore}% Authentic Estimate
            </span>
          </div>

          <div className="divide-y divide-[#E6EDDC]">
            {kol.credibilityIndicators.map((ind) => (
              <div key={ind.label} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#223D32]">{ind.label}</p>
                  <p className="text-xs text-[#263329]/75 mt-0.5">{ind.detail}</p>
                </div>
                <span
                  className={`text-xs font-semibold whitespace-nowrap ${
                    ind.status === 'Consistent Pattern'
                      ? 'text-[#315C35]'
                      : 'text-[#B85D43]'
                  }`}
                >
                  {ind.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'content' && (
        <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm overflow-x-auto">
          <h2 className="font-display text-lg font-bold text-[#223D32] mb-4">
            Recent Content Performance
          </h2>
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-[#E6EDDC] text-xs font-semibold text-[#6F874B]">
                <th className="py-2.5 pr-4">Content Title</th>
                <th className="py-2.5 px-3">Platform</th>
                <th className="py-2.5 px-3 text-right">Likes</th>
                <th className="py-2.5 px-3 text-right">Comments</th>
                <th className="py-2.5 px-3 text-right">Views</th>
                <th className="py-2.5 pl-3 text-right">ER</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EDDC] text-sm">
              {kol.recentContent.map((post) => (
                <tr key={post.id}>
                  <td className="py-3 pr-4 font-medium text-[#223D32]">{post.title}</td>
                  <td className="py-3 px-3 text-xs text-[#263329]/75">{post.platform}</td>
                  <td className="py-3 px-3 text-right font-mono-tabular text-xs">
                    {formatCompactNumber(post.likes)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono-tabular text-xs">
                    {formatCompactNumber(post.comments)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono-tabular text-xs">
                    {formatCompactNumber(post.views)}
                  </td>
                  <td className="py-3 pl-3 text-right font-mono-tabular text-xs font-semibold text-[#315C35]">
                    {formatEngagement(post.engagementRate)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'sentiment' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-[#223D32] mb-1">
              Sentiment Distribution
            </h2>
            <p className="text-xs text-[#263329]/65 mb-3">
              {kol.sentiment.totalAnalyzed} comments analyzed
            </p>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={3}
                  >
                    {sentimentData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-5 text-xs font-medium mt-2">
              <span className="text-[#315C35]">Positive {kol.sentiment.positivePct}%</span>
              <span className="text-[#6F874B]">Neutral {kol.sentiment.neutralPct}%</span>
              <span className="text-[#B85D43]">Negative {kol.sentiment.negativePct}%</span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-[#223D32] mb-4">
              Sample Audience Comments
            </h2>
            <div className="divide-y divide-[#E6EDDC]">
              {kol.sampleComments.map((c) => (
                <div key={c.id} className="py-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-[#223D32]">{c.author}</span>
                    <span
                      className={`font-semibold ${
                        c.sentiment === 'Positive'
                          ? 'text-[#315C35]'
                          : c.sentiment === 'Negative'
                          ? 'text-[#B85D43]'
                          : 'text-[#6F874B]'
                      }`}
                    >
                      {c.sentiment}
                    </span>
                  </div>
                  <p className="text-sm text-[#263329]/85">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
