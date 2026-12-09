import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bookmark,
  BookmarkCheck,
  Filter,
  GitCompare,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ALL_CATEGORIES,
  ALL_COUNTRIES,
  ALL_PLATFORMS,
  GLOBAL_KOL_DATABASE,
} from '../../data/kolDatabase';
import { DiscoveryFilters, KOLProfile } from '../../types/kol';
import {
  calculateMatchScore,
  formatCompactNumber,
  formatEngagement,
} from '../../utils/kolAnalytics';
import { CreatorAvatar } from '../common/CreatorAvatar';
import { KoalaEmptyState } from '../common/KoalaMascot';

interface KOLDiscoveryProps {
  filters: DiscoveryFilters;
  onChangeFilters: (next: DiscoveryFilters) => void;
  shortlistIds: string[];
  compareIds: string[];
  onToggleShortlist: (kol: KOLProfile) => void;
  onToggleCompare: (kol: KOLProfile) => void;
  onViewProfile: (kol: KOLProfile) => void;
  onAnalyzeKOL: (kol: KOLProfile) => void;
}

const DEFAULT_FILTERS: DiscoveryFilters = {
  search: '',
  regionTab: 'All',
  country: 'All',
  platform: 'All',
  category: 'All',
  followersRange: 'All',
  minEngagement: 0,
  audienceLocation: '',
  demographic: 'All',
  sortBy: 'followers',
};

export const KOLDiscovery: React.FC<KOLDiscoveryProps> = ({
  filters,
  onChangeFilters,
  shortlistIds,
  compareIds,
  onToggleShortlist,
  onToggleCompare,
  onViewProfile,
  onAnalyzeKOL,
}) => {
  const [visibleCount, setVisibleCount] = useState(9);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredKOLs = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    const locQuery = filters.audienceLocation.trim().toLowerCase();

    const list = GLOBAL_KOL_DATABASE.filter((kol) => {
      if (filters.regionTab === 'Indonesia' && kol.region !== 'Indonesia') return false;
      if (filters.regionTab === 'International' && kol.region === 'Indonesia') return false;

      if (filters.country !== 'All' && kol.country !== filters.country) return false;
      if (filters.platform !== 'All' && !kol.platforms.includes(filters.platform)) return false;
      if (filters.category !== 'All' && kol.category !== filters.category) return false;

      if (filters.followersRange !== 'All') {
        if (filters.followersRange === 'Nano' && kol.followers >= 10_000) return false;
        if (
          filters.followersRange === 'Micro' &&
          (kol.followers < 10_000 || kol.followers >= 100_000)
        )
          return false;
        if (
          filters.followersRange === 'Macro' &&
          (kol.followers < 100_000 || kol.followers >= 1_000_000)
        )
          return false;
        if (filters.followersRange === 'Mega' && kol.followers < 1_000_000) return false;
      }

      if ((kol.engagementRate ?? 0) < filters.minEngagement) return false;

      if (locQuery && !kol.audienceLocation.toLowerCase().includes(locQuery) && !kol.country.toLowerCase().includes(locQuery)) {
        return false;
      }

      if (filters.demographic !== 'All') {
        if (
          filters.demographic === 'Female Majority' &&
          !kol.audienceDemographics.genderSplit.includes('Female 6') &&
          !kol.audienceDemographics.genderSplit.includes('Female 7') &&
          !kol.audienceDemographics.genderSplit.includes('Female 8')
        )
          return false;
        if (
          filters.demographic === 'Male Majority' &&
          !kol.audienceDemographics.genderSplit.includes('Male 6') &&
          !kol.audienceDemographics.genderSplit.includes('Male 7') &&
          !kol.audienceDemographics.genderSplit.includes('Male 8')
        )
          return false;
        if (
          filters.demographic === 'Gen Z (13–24)' &&
          !kol.audienceDemographics.ageGroup.includes('13') &&
          !kol.audienceDemographics.ageGroup.includes('16') &&
          !kol.audienceDemographics.ageGroup.includes('18–24')
        )
          return false;
      }

      if (query) {
        const searchable = `${kol.name} ${kol.username} ${kol.country} ${kol.category} ${kol.platforms.join(' ')} ${kol.subNiches.join(' ')}`.toLowerCase();
        if (!searchable.includes(query)) return false;
      }

      return true;
    });

    const criteria = {
      campaignName: 'Discovery Match',
      objective: 'Brand Awareness',
      targetAudience: filters.demographic === 'All' ? '' : filters.demographic,
      targetCountry: filters.country === 'All' ? 'All' : filters.country,
      platform: filters.platform,
      category: filters.category,
      targetFollowersMin: 100000,
      targetFollowersMax: 50000000,
      minEngagementRate: Math.max(3.0, filters.minEngagement),
    };

    return list.sort((a, b) => {
      if (filters.sortBy === 'followers') return b.followers - a.followers;
      if (filters.sortBy === 'engagement')
        return (b.engagementRate ?? 0) - (a.engagementRate ?? 0);
      if (filters.sortBy === 'alphabetical') return a.name.localeCompare(b.name);
      return (
        calculateMatchScore(b, criteria).totalScore -
        calculateMatchScore(a, criteria).totalScore
      );
    });
  }, [filters]);

  const visibleKOLs = filteredKOLs.slice(0, visibleCount);

  const handleReset = () => {
    onChangeFilters(DEFAULT_FILTERS);
    setVisibleCount(9);
  };

  const renderFilterSidebar = () => (
    <div className="bg-white rounded-2xl border border-[#A5B68C]/35 shadow-sm p-5 space-y-5">
      <div className="flex items-center justify-between">
        <span className="font-display font-bold text-base text-[#223D32] inline-flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#315C35]" />
          Filters
        </span>
        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-medium text-[#6F874B] hover:text-[#223D32] inline-flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#223D32] mb-1.5">Country</label>
        <select
          value={filters.country}
          onChange={(e) => onChangeFilters({ ...filters, country: e.target.value })}
          className="w-full px-3 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-xs"
        >
          <option value="All">All Countries</option>
          {ALL_COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#223D32] mb-1.5">
          Social Media Platform
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {(['All', ...ALL_PLATFORMS] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onChangeFilters({ ...filters, platform: p })}
              className={`px-2.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                filters.platform === p
                  ? 'bg-[#315C35] text-white'
                  : 'bg-[#F7F7F0] text-[#263329] hover:bg-[#E6EDDC]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#223D32] mb-1.5">Category / Niche</label>
        <select
          value={filters.category}
          onChange={(e) =>
            onChangeFilters({
              ...filters,
              category: e.target.value as DiscoveryFilters['category'],
            })
          }
          className="w-full px-3 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-xs"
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
        <label className="block text-xs font-semibold text-[#223D32] mb-1.5">
          Followers Range
        </label>
        <select
          value={filters.followersRange}
          onChange={(e) =>
            onChangeFilters({
              ...filters,
              followersRange: e.target.value as DiscoveryFilters['followersRange'],
            })
          }
          className="w-full px-3 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-xs"
        >
          <option value="All">All Tiers</option>
          <option value="Nano">Nano (&lt;10K)</option>
          <option value="Micro">Micro (10K–100K)</option>
          <option value="Macro">Macro (100K–1M)</option>
          <option value="Mega">Mega (1M+)</option>
        </select>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-semibold text-[#223D32]">Min. Engagement Rate</label>
          <span className="text-xs font-mono-tabular font-semibold text-[#315C35]">
            {filters.minEngagement.toFixed(1)}%
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={7}
          step={0.5}
          value={filters.minEngagement}
          onChange={(e) =>
            onChangeFilters({ ...filters, minEngagement: Number(e.target.value) })
          }
          className="w-full accent-[#315C35]"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#223D32] mb-1.5">
          Audience Location
        </label>
        <input
          type="text"
          value={filters.audienceLocation}
          onChange={(e) => onChangeFilters({ ...filters, audienceLocation: e.target.value })}
          placeholder="e.g., Indonesia, Malaysia, US..."
          className="w-full px-3 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-xs"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#223D32] mb-1.5">
          Audience Demographics
        </label>
        <select
          value={filters.demographic}
          onChange={(e) => onChangeFilters({ ...filters, demographic: e.target.value })}
          className="w-full px-3 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-xs"
        >
          <option value="All">All Demographics</option>
          <option value="Female Majority">Female Majority (60%+)</option>
          <option value="Male Majority">Male Majority (60%+)</option>
          <option value="Gen Z (13–24)">Gen Z Focus (13–24)</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header & Region Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#223D32]">
            Global KOL Discovery
          </h1>
          <p className="text-sm text-[#263329]/70 mt-0.5">
            Explore Indonesian, Asian, and International creators with transparent data source classification.
          </p>
        </div>

        {/* Region Segmented Control */}
        <div className="inline-flex p-1 bg-white rounded-xl border border-[#A5B68C]/35 shadow-sm self-start">
          {(['All', 'Indonesia', 'International'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onChangeFilters({ ...filters, regionTab: tab })}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filters.regionTab === tab
                  ? 'bg-[#315C35] text-white'
                  : 'text-[#263329]/75 hover:text-[#223D32]'
              }`}
            >
              {tab === 'All' ? 'All Countries' : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Top Search & Sort Toolbar */}
      <div className="bg-white rounded-2xl border border-[#A5B68C]/35 shadow-sm p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#6F874B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChangeFilters({ ...filters, search: e.target.value })}
            placeholder="Search influencer name, @username, country, niche, or platform..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-sm focus:outline-none focus:border-[#315C35]"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="xl:hidden px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-xs font-semibold text-[#223D32] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#263329]/65 whitespace-nowrap">Sort by:</span>
            <select
              value={filters.sortBy}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  sortBy: e.target.value as DiscoveryFilters['sortBy'],
                })
              }
              className="px-3 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-xs font-semibold text-[#223D32]"
            >
              <option value="followers">Highest Followers</option>
              <option value="engagement">Highest Engagement</option>
              <option value="match">Best Match Score</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Split: Left Filters + Right Influencer Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Desktop Sidebar Filters */}
        <div className="hidden xl:block xl:col-span-3 sticky top-20">
          {renderFilterSidebar()}
        </div>

        {/* Mobile Collapsible Filters */}
        {mobileFiltersOpen && (
          <div className="xl:hidden">{renderFilterSidebar()}</div>
        )}

        {/* Influencer Grid */}
        <div className="xl:col-span-9 space-y-5">
          <div className="flex items-center justify-between text-xs text-[#263329]/75">
            <span>
              Showing <strong className="text-[#223D32]">{visibleKOLs.length}</strong> of{' '}
              <strong className="text-[#223D32]">{filteredKOLs.length}</strong> matching creators
            </span>
            <span className="text-[#6F874B]">
              Simulated & verified benchmark labels shown per creator
            </span>
          </div>

          {filteredKOLs.length === 0 ? (
            <KoalaEmptyState
              title="No matching influencers found"
              description="Try adjusting your country, platform, niche, or follower range filters to explore more creators."
              actionLabel="Reset All Filters"
              onAction={handleReset}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleKOLs.map((kol) => {
                  const isShortlisted = shortlistIds.includes(kol.id);
                  const isCompared = compareIds.includes(kol.id);
                  return (
                    <motion.div
                      key={kol.id}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.18 }}
                      className="bg-white rounded-2xl border border-[#A5B68C]/35 shadow-sm p-5 flex flex-col justify-between"
                    >
                      <div>
                        {/* Prominent Creator Portrait */}
                        <div className="mb-4">
                          <CreatorAvatar
                            name={kol.name}
                            bg={kol.avatarBg}
                            accent={kol.avatarAccent}
                            flag={kol.flag}
                            photoUrl={kol.avatarUrl}
                            portraitStyle={kol.portraitStyle}
                            size="card"
                          />
                        </div>

                        {/* Creator Identity */}
                        <div className="mb-3">
                          <h3 className="font-display font-bold text-lg text-[#223D32] truncate">
                            {kol.name}
                          </h3>
                          <p className="text-xs text-[#6F874B] truncate">{kol.username}</p>
                        </div>

                        {/* Unboxed Clean Metadata */}
                        <div className="text-xs text-[#263329]/75 mb-3 space-y-1">
                          <p className="truncate">
                            {kol.country} · {kol.category}
                          </p>
                          <p className="truncate text-[#6F874B] font-medium">
                            {kol.platforms.join(' / ')}
                          </p>
                        </div>

                        {/* Key Metrics Row */}
                        <div className="grid grid-cols-2 gap-2.5 bg-[#F7F7F0] rounded-xl p-3 mb-3 border border-[#E6EDDC]">
                          <div>
                            <p className="text-[11px] text-[#263329]/65">Followers</p>
                            <p className="text-sm font-bold text-[#223D32] font-mono-tabular">
                              {formatCompactNumber(kol.followers)}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] text-[#263329]/65">Engagement</p>
                            <p className="text-sm font-bold text-[#315C35] font-mono-tabular">
                              {formatEngagement(kol.engagementRate)}
                            </p>
                          </div>
                        </div>

                        <p className="text-[11px] text-[#263329]/70 line-clamp-1 mb-2">
                          Audience: {kol.audienceLocation}
                        </p>
                        <p className="text-[11px] font-medium text-[#315C35] mb-4">
                          {kol.dataStatus} · Updated {kol.lastUpdated}
                        </p>
                      </div>

                      {/* Card Actions */}
                      <div className="pt-3 border-t border-[#E6EDDC] space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => onViewProfile(kol)}
                            className="py-2 px-3 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            View Profile
                          </button>
                          <button
                            type="button"
                            onClick={() => onAnalyzeKOL(kol)}
                            className="py-2 px-3 rounded-xl bg-[#E6EDDC] hover:bg-[#D5E1C5] text-[#223D32] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Analyze
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => onToggleShortlist(kol)}
                            className={`py-1.5 px-2.5 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                              isShortlisted
                                ? 'bg-[#E6EDDC] border-[#315C35] text-[#223D32]'
                                : 'bg-white border-[#A5B68C]/40 text-[#263329]/80 hover:bg-[#F7F7F0]'
                            }`}
                          >
                            {isShortlisted ? (
                              <>
                                <BookmarkCheck className="w-3.5 h-3.5 text-[#315C35]" />
                                Shortlisted
                              </>
                            ) : (
                              <>
                                <Bookmark className="w-3.5 h-3.5" />
                                Shortlist
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleCompare(kol)}
                            className={`py-1.5 px-2.5 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                              isCompared
                                ? 'bg-[#223D32] border-[#223D32] text-white'
                                : 'bg-white border-[#A5B68C]/40 text-[#263329]/80 hover:bg-[#F7F7F0]'
                            }`}
                          >
                            <GitCompare className="w-3.5 h-3.5" />
                            {isCompared ? 'Comparing' : 'Compare'}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {visibleCount < filteredKOLs.length && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="px-6 py-2.5 rounded-xl bg-white border border-[#A5B68C]/50 hover:bg-[#E6EDDC] text-[#223D32] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Load More Creators ({filteredKOLs.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
