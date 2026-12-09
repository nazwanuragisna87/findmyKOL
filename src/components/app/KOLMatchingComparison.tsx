import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Check, GitCompare, Plus, Sparkles, X } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ALL_CATEGORIES,
  ALL_COUNTRIES,
  ALL_PLATFORMS,
  GLOBAL_KOL_DATABASE,
} from '../../data/kolDatabase';
import { CampaignCriteria, KOLProfile } from '../../types/kol';
import {
  calculateMatchScore,
  formatCompactNumber,
  formatEngagement,
} from '../../utils/kolAnalytics';
import { CreatorAvatar } from '../common/CreatorAvatar';

interface KOLMatchingComparisonProps {
  criteria: CampaignCriteria;
  onChangeCriteria: (next: CampaignCriteria) => void;
  compareIds: string[];
  onToggleCompare: (kol: KOLProfile) => void;
  onViewProfile: (kol: KOLProfile) => void;
  onToggleShortlist: (kol: KOLProfile) => void;
  shortlistIds: string[];
}

export const KOLMatchingComparison: React.FC<KOLMatchingComparisonProps> = ({
  criteria,
  onChangeCriteria,
  compareIds,
  onToggleCompare,
  onViewProfile,
  onToggleShortlist,
  shortlistIds,
}) => {
  const [showAllRanked, setShowAllRanked] = useState(false);

  const rankedResults = useMemo(() => {
    return GLOBAL_KOL_DATABASE.map((kol) => ({
      kol,
      breakdown: calculateMatchScore(kol, criteria),
    })).sort((a, b) => b.breakdown.totalScore - a.breakdown.totalScore);
  }, [criteria]);

  const topCandidate = rankedResults[0];

  const comparedItems = useMemo(() => {
    const activeIds =
      compareIds.length > 0
        ? compareIds
        : rankedResults.slice(0, 3).map((r) => r.kol.id);
    return activeIds
      .map((id) => rankedResults.find((r) => r.kol.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [compareIds, rankedResults]);

  const comparisonChartData = comparedItems.map(({ kol, breakdown }) => ({
    name: kol.name.split(' ')[0],
    matchScore: breakdown.totalScore,
    authenticity: kol.authenticityScore,
    engagementScaled: Math.min(100, Math.round((kol.engagementRate ?? 0) * 12)),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#223D32]">
          KOL Matching & Comparison
        </h1>
        <p className="text-sm text-[#263329]/70 mt-0.5">
          Configure campaign criteria to compute weighted Match Scores and compare candidates side-by-side.
        </p>
      </div>

      {/* A. Campaign Criteria Form */}
      <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#223D32]">
            Campaign Criteria Configuration
          </h2>
          <span className="text-xs text-[#6F874B]">
            Weights: Niche 30% · Audience 20% · Platform 20% · Engagement 20% · Geo 10%
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">
              Campaign Name
            </label>
            <input
              type="text"
              value={criteria.campaignName}
              onChange={(e) =>
                onChangeCriteria({ ...criteria, campaignName: e.target.value })
              }
              className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">
              Campaign Objective
            </label>
            <select
              value={criteria.objective}
              onChange={(e) =>
                onChangeCriteria({ ...criteria, objective: e.target.value })
              }
              className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            >
              <option value="Brand Awareness">Brand Awareness</option>
              <option value="Product Launch">Product Launch</option>
              <option value="Lead & Conversion">Lead & Conversion</option>
              <option value="PR Reputation">PR Reputation</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">
              Target Country
            </label>
            <select
              value={criteria.targetCountry}
              onChange={(e) =>
                onChangeCriteria({ ...criteria, targetCountry: e.target.value })
              }
              className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            >
              <option value="All">All Countries</option>
              <option value="Asia">Asia Region</option>
              {ALL_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">
              Social Media Platform
            </label>
            <select
              value={criteria.platform}
              onChange={(e) =>
                onChangeCriteria({
                  ...criteria,
                  platform: e.target.value as CampaignCriteria['platform'],
                })
              }
              className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            >
              <option value="All">All Platforms</option>
              {ALL_PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">
              Category / Niche
            </label>
            <select
              value={criteria.category}
              onChange={(e) =>
                onChangeCriteria({
                  ...criteria,
                  category: e.target.value as CampaignCriteria['category'],
                })
              }
              className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            >
              <option value="All">All Categories</option>
              {ALL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">
              Target Audience Profile
            </label>
            <input
              type="text"
              value={criteria.targetAudience}
              onChange={(e) =>
                onChangeCriteria({ ...criteria, targetAudience: e.target.value })
              }
              placeholder="e.g., Female 18-34 Jakarta"
              className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#223D32] mb-1">
              Min. Followers Tier
            </label>
            <select
              value={criteria.targetFollowersMin}
              onChange={(e) =>
                onChangeCriteria({
                  ...criteria,
                  targetFollowersMin: Number(e.target.value),
                })
              }
              className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
            >
              <option value={100000}>100K+ (Macro)</option>
              <option value={1000000}>1M+ (Mega)</option>
              <option value={5000000}>5M+ (Top Tier)</option>
              <option value={10000000}>10M+ (Global)</option>
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-[#223D32] mb-1">
              <span>Min. Engagement Rate</span>
              <span className="font-mono-tabular text-[#315C35]">
                {criteria.minEngagementRate.toFixed(1)}%
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={7}
              step={0.5}
              value={criteria.minEngagementRate}
              onChange={(e) =>
                onChangeCriteria({
                  ...criteria,
                  minEngagementRate: Number(e.target.value),
                })
              }
              className="w-full accent-[#315C35] mt-2"
            />
          </div>
        </div>
      </div>

      {/* Recommended Candidate Banner */}
      {topCandidate && (
        <div className="bg-[#E6EDDC]/85 rounded-2xl border border-[#A5B68C]/50 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#315C35] text-white flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#315C35]">
                Recommended Candidate for {criteria.campaignName}
              </p>
              <h3 className="font-display text-xl font-bold text-[#223D32]">
                {topCandidate.kol.name} — {topCandidate.breakdown.totalScore}% Match
              </h3>
              <p className="text-xs text-[#263329]/75 mt-0.5">
                {topCandidate.kol.country} · {topCandidate.kol.category} ·{' '}
                {formatCompactNumber(topCandidate.kol.followers)} followers ·{' '}
                {formatEngagement(topCandidate.kol.engagementRate)} ER
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onViewProfile(topCandidate.kol)}
              className="px-4 py-2 rounded-xl bg-[#315C35] text-white text-xs font-semibold hover:bg-[#223D32] cursor-pointer whitespace-nowrap"
            >
              View Profile
            </button>
            <button
              type="button"
              onClick={() => onToggleShortlist(topCandidate.kol)}
              className="px-4 py-2 rounded-xl bg-white border border-[#A5B68C]/50 text-[#223D32] text-xs font-semibold hover:bg-[#F7F7F0] cursor-pointer whitespace-nowrap"
            >
              {shortlistIds.includes(topCandidate.kol.id) ? 'Shortlisted' : 'Add to Shortlist'}
            </button>
          </div>
        </div>
      )}

      {/* B. Ranked KOL Match Score List */}
      <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#223D32]">
            Computed KOL Match Scores
          </h2>
          <button
            type="button"
            onClick={() => setShowAllRanked(!showAllRanked)}
            className="text-xs font-semibold text-[#315C35] hover:underline cursor-pointer"
          >
            {showAllRanked ? 'Show Top 5' : `Show All (${rankedResults.length})`}
          </button>
        </div>

        <div className="divide-y divide-[#E6EDDC]">
          {(showAllRanked ? rankedResults : rankedResults.slice(0, 5)).map(
            ({ kol, breakdown }) => {
              const isCompared = compareIds.includes(kol.id);
              return (
                <div
                  key={kol.id}
                  className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <CreatorAvatar
                      name={kol.name}
                      bg={kol.avatarBg}
                      accent={kol.avatarAccent}
                      flag={kol.flag}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-[#223D32] truncate">
                        {kol.name}{' '}
                        <span className="font-normal text-[#6F874B]">{kol.username}</span>
                      </p>
                      <p className="text-xs text-[#263329]/70 truncate">
                        {kol.country} · {kol.category} · {kol.primaryPlatform} ·{' '}
                        {formatCompactNumber(kol.followers)} ·{' '}
                        {formatEngagement(kol.engagementRate)} ER
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 max-w-md space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#263329]/70">
                        Niche {breakdown.nicheScore}% · Aud {breakdown.audienceScore}% · Plat{' '}
                        {breakdown.platformScore}% · Eng {breakdown.engagementScore}% · Geo{' '}
                        {breakdown.geoScore}%
                      </span>
                      <span className="font-mono-tabular font-bold text-[#315C35]">
                        {breakdown.totalScore}% Match
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#F7F7F0] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${breakdown.totalScore}%` }}
                        transition={{ duration: 0.55 }}
                        className="h-full rounded-full bg-[#315C35]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleCompare(kol)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 cursor-pointer border ${
                        isCompared
                          ? 'bg-[#223D32] border-[#223D32] text-white'
                          : 'bg-[#F7F7F0] border-[#A5B68C]/40 text-[#223D32] hover:bg-[#E6EDDC]'
                      }`}
                    >
                      {isCompared ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      {isCompared ? 'Selected' : 'Compare'}
                    </button>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>

      {/* C. Side-by-Side Comparison Dashboard */}
      <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#223D32] inline-flex items-center gap-2">
              <GitCompare className="w-5 h-5 text-[#315C35]" />
              Side-by-Side Comparison Dashboard
            </h2>
            <p className="text-xs text-[#263329]/65">
              {compareIds.length > 0
                ? `Comparing ${comparedItems.length} selected candidates`
                : 'Auto-displaying top 3 matches — click Compare on any KOL above to customize.'}
            </p>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {comparedItems.slice(0, 4).map(({ kol, breakdown }) => (
            <div
              key={kol.id}
              className="rounded-2xl bg-[#F7F7F0] border border-[#A5B68C]/35 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <CreatorAvatar
                    name={kol.name}
                    bg={kol.avatarBg}
                    accent={kol.avatarAccent}
                    flag={kol.flag}
                    size="sm"
                  />
                  <div>
                    <p className="font-display font-bold text-base text-[#223D32]">{kol.name}</p>
                    <p className="text-xs text-[#6F874B]">{kol.username}</p>
                  </div>
                </div>
                {compareIds.includes(kol.id) && (
                  <button
                    type="button"
                    onClick={() => onToggleCompare(kol)}
                    aria-label="Remove from comparison"
                    className="p-1 rounded-lg hover:bg-white text-[#263329]/60 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="bg-white rounded-xl p-3 flex items-center justify-between border border-[#E6EDDC]">
                <span className="text-xs font-medium text-[#6F874B]">Match Score</span>
                <span className="text-lg font-bold text-[#315C35] font-mono-tabular">
                  {breakdown.totalScore}%
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#263329]/70">Followers</span>
                  <span className="font-mono-tabular font-semibold text-[#223D32]">
                    {formatCompactNumber(kol.followers)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#263329]/70">Engagement Rate</span>
                  <span className="font-mono-tabular font-semibold text-[#315C35]">
                    {formatEngagement(kol.engagementRate)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#263329]/70">Average Likes</span>
                  <span className="font-mono-tabular font-semibold text-[#223D32]">
                    {formatCompactNumber(kol.avgLikes)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#263329]/70">Average Comments</span>
                  <span className="font-mono-tabular font-semibold text-[#223D32]">
                    {formatCompactNumber(kol.avgComments)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#263329]/70">Audience Authenticity</span>
                  <span className="font-mono-tabular font-semibold text-[#223D32]">
                    {kol.authenticityScore}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#263329]/70">Niche</span>
                  <span className="font-semibold text-[#223D32]">{kol.category}</span>
                </div>
                <div className="pt-1 text-[11px] text-[#263329]/70">
                  Audience: {kol.audienceLocation}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Chart */}
        <div className="h-64 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6EDDC" />
              <XAxis dataKey="name" stroke="#6F874B" fontSize={12} />
              <YAxis stroke="#6F874B" fontSize={12} domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="matchScore" name="Match Score (%)" fill="#315C35" radius={[6, 6, 0, 0]} />
              <Bar dataKey="authenticity" name="Authenticity (%)" fill="#6F874B" radius={[6, 6, 0, 0]} />
              <Bar
                dataKey="engagementScaled"
                name="Engagement Index"
                fill="#A5B68C"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
