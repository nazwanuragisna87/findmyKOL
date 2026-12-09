import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GLOBAL_KOL_DATABASE } from '../../data/kolDatabase';
import { AppRoute, KOLProfile } from '../../types/kol';
import { formatCompactNumber, formatEngagement } from '../../utils/kolAnalytics';
import { CountUpNumber } from '../common/CountUpNumber';
import { CreatorAvatar } from '../common/CreatorAvatar';

interface DashboardOverviewProps {
  shortlistIds: string[];
  onViewProfile: (kol: KOLProfile) => void;
  onAnalyzeKOL: (kol: KOLProfile) => void;
  onNavigate: (route: AppRoute) => void;
}

const PLATFORM_ENGAGEMENT_DATA = [
  { platform: 'TikTok', avgER: 5.8 },
  { platform: 'YouTube', avgER: 4.5 },
  { platform: 'Instagram', avgER: 4.1 },
];

const MONTHLY_REACH_SERIES = [
  { month: 'Jul', reach: 108, engagement: 4.1 },
  { month: 'Aug', reach: 114, engagement: 4.3 },
  { month: 'Sep', reach: 121, engagement: 4.5 },
  { month: 'Oct', reach: 125, engagement: 4.4 },
  { month: 'Nov', reach: 132, engagement: 4.7 },
  { month: 'Dec', reach: 136, engagement: 4.6 },
];

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  shortlistIds,
  onViewProfile,
  onAnalyzeKOL,
  onNavigate,
}) => {
  const avgEngagement = Number(
    (
      GLOBAL_KOL_DATABASE.reduce((sum, k) => sum + (k.engagementRate ?? 0), 0) /
      GLOBAL_KOL_DATABASE.length
    ).toFixed(1)
  );
  const avgAuthenticity = Math.round(
    GLOBAL_KOL_DATABASE.reduce((sum, k) => sum + k.authenticityScore, 0) /
      GLOBAL_KOL_DATABASE.length
  );
  const totalFollowersMillions = Math.round(
    GLOBAL_KOL_DATABASE.reduce((sum, k) => sum + k.followers, 0) / 1_000_000
  );

  const topPerformers = [...GLOBAL_KOL_DATABASE]
    .sort((a, b) => (b.engagementRate ?? 0) - (a.engagementRate ?? 0))
    .slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#223D32]">
            Analytics Dashboard
          </h1>
          <p className="text-sm text-[#263329]/70 mt-0.5">
            Overview of Indonesian & global creator metrics, authenticity benchmarks, and active shortlist ({shortlistIds.length} saved).
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('discovery')}
            className="px-4 py-2.5 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            Discover KOLs
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('matching')}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#A5B68C]/50 hover:bg-[#E6EDDC] text-[#223D32] text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            Match & Compare
          </button>
        </div>
      </div>

      {/* 4 Main Statistics with Count-Up Animation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#6F874B]">Total Influencers Analyzed</span>
            <div className="w-9 h-9 rounded-xl bg-[#E6EDDC] text-[#315C35] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#223D32] font-mono-tabular">
            <CountUpNumber target={1248} />
          </p>
          <p className="text-xs text-[#263329]/65 mt-1">
            {GLOBAL_KOL_DATABASE.length} featured in live directory
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#6F874B]">Average Engagement Rate</span>
            <div className="w-9 h-9 rounded-xl bg-[#E6EDDC] text-[#315C35] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#223D32] font-mono-tabular">
            <CountUpNumber target={avgEngagement} decimals={1} suffix="%" />
          </p>
          <p className="text-xs text-[#263329]/65 mt-1">Cross-platform benchmark mean</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-5 border border-[#A5B68C]/35 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#6F874B]">Total Audience</span>
            <div className="w-9 h-9 rounded-xl bg-[#E6EDDC] text-[#315C35] flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#223D32] font-mono-tabular">
            <CountUpNumber target={totalFollowersMillions} suffix="M" />
          </p>
          <p className="text-xs text-[#263329]/65 mt-1">Combined global follower footprint</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="bg-[#E6EDDC]/70 rounded-2xl p-5 border border-[#A5B68C]/45 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#315C35]">Audience Authenticity Score</span>
            <div className="w-9 h-9 rounded-xl bg-white text-[#315C35] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#223D32] font-mono-tabular">
            <CountUpNumber target={avgAuthenticity} suffix="%" />
          </p>
          <p className="text-xs text-[#315C35]/80 mt-1">Estimated portfolio authenticity</p>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Influencer Performance Trend */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-[#A5B68C]/35 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#223D32]">
            Influencer Performance Trend
          </h2>
          <p className="text-xs text-[#263329]/65 mb-4">
            Average engagement rate (%) across monitored creators
          </p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_REACH_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EDDC" />
                <XAxis dataKey="month" stroke="#6F874B" fontSize={12} />
                <YAxis stroke="#6F874B" fontSize={12} domain={[3.5, 5.2]} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #A5B68C',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="engagement"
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

        {/* Engagement Rate Chart by Platform */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-6 border border-[#A5B68C]/35 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#223D32]">
            Engagement by Platform
          </h2>
          <p className="text-xs text-[#263329]/65 mb-4">Average ER (%) comparison</p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PLATFORM_ENGAGEMENT_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EDDC" />
                <XAxis dataKey="platform" stroke="#6F874B" fontSize={11} />
                <YAxis stroke="#6F874B" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #A5B68C',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="avgER" name="Avg ER (%)" fill="#315C35" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Audience Reach Chart */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-6 border border-[#A5B68C]/35 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#223D32]">
            Audience Reach Chart
          </h2>
          <p className="text-xs text-[#263329]/65 mb-4">Monthly reach index (M)</p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_REACH_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EDDC" />
                <XAxis dataKey="month" stroke="#6F874B" fontSize={11} />
                <YAxis stroke="#6F874B" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #A5B68C',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="reach"
                  name="Reach (M)"
                  stroke="#6F874B"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#223D32' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Split: Top Performing Influencers + Recent Analysis Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-[#A5B68C]/35 shadow-sm overflow-x-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-[#223D32]">
              Top Performing Influencers
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('discovery')}
              className="text-xs font-semibold text-[#315C35] hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>

          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#E6EDDC] text-[11px] font-semibold text-[#6F874B]">
                <th className="py-2.5 pr-3">Creator</th>
                <th className="py-2.5 px-3">Country · Platform</th>
                <th className="py-2.5 px-3 text-right">Followers</th>
                <th className="py-2.5 px-3 text-right">Engagement</th>
                <th className="py-2.5 px-3 text-right">Authenticity</th>
                <th className="py-2.5 pl-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EDDC] text-sm">
              {topPerformers.map((kol) => (
                <tr key={kol.id} className="hover:bg-[#F7F7F0]/70 transition-colors">
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-3">
                      <CreatorAvatar
                        name={kol.name}
                        bg={kol.avatarBg}
                        accent={kol.avatarAccent}
                        flag={kol.flag}
                        size="sm"
                      />
                      <div>
                        <p className="font-semibold text-[#223D32] text-sm">{kol.name}</p>
                        <p className="text-xs text-[#263329]/65">{kol.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-xs text-[#263329]/80">
                    {kol.country} · {kol.primaryPlatform}
                  </td>
                  <td className="py-3 px-3 text-right font-mono-tabular text-xs font-semibold text-[#223D32]">
                    {formatCompactNumber(kol.followers)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono-tabular text-xs font-semibold text-[#315C35]">
                    {formatEngagement(kol.engagementRate)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono-tabular text-xs text-[#223D32]">
                    {kol.authenticityScore}%
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <button
                      type="button"
                      onClick={() => onViewProfile(kol)}
                      className="px-3 py-1.5 rounded-lg bg-[#E6EDDC] hover:bg-[#315C35] hover:text-white text-[#223D32] text-xs font-medium transition-colors cursor-pointer"
                    >
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-[#A5B68C]/35 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#223D32] mb-4">
            Recent Analysis Activity
          </h2>
          <div className="divide-y divide-[#E6EDDC]">
            {GLOBAL_KOL_DATABASE.slice(0, 5).map((kol) => (
              <div key={kol.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#223D32] truncate">{kol.name}</p>
                  <p className="text-xs text-[#263329]/65 truncate">
                    {kol.dataStatus} · {kol.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onAnalyzeKOL(kol)}
                  className="px-2.5 py-1.5 rounded-lg border border-[#A5B68C]/45 text-xs font-medium text-[#315C35] hover:bg-[#E6EDDC] transition-colors shrink-0 cursor-pointer"
                >
                  Analyze
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
