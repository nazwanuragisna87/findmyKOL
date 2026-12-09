import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Edit3,
  Eye,
  GitCompare,
  HeartHandshake,
  Instagram,
  LineChart,
  Mail,
  MapPin,
  Menu,
  Search,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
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
import {
  ContactInfoConfig,
  DiscoveryFilters,
  UserAccount,
} from '../../types/kol';
import { ASSETS, FindMyKOLLogo } from '../common/KoalaMascot';
import { TransparentKoala } from '../common/TransparentKoala';
import { ChibiAvatar, TEAM_MEMBERS } from '../common/ChibiAvatar';
import { CountUpNumber } from '../common/CountUpNumber';

interface LandingPageProps {
  currentUser: UserAccount | null;
  contactInfo: ContactInfoConfig;
  onUpdateContactInfo: (next: ContactInfoConfig) => void;
  onNavigateLogin: () => void;
  onNavigateRegister: () => void;
  onExploreDashboard: () => void;
  onLaunchDiscovery: (partial: Partial<DiscoveryFilters>) => void;
}

const HERO_MINI_CHART = [
  { name: 'W1', score: 3.4 },
  { name: 'W2', score: 3.9 },
  { name: 'W3', score: 4.2 },
  { name: 'W4', score: 4.8 },
];

const PREVIEW_TREND = [
  { month: 'Jul', engagement: 3.6, authenticity: 89 },
  { month: 'Aug', engagement: 3.9, authenticity: 90 },
  { month: 'Sep', engagement: 4.2, authenticity: 91 },
  { month: 'Oct', engagement: 4.4, authenticity: 92 },
  { month: 'Nov', engagement: 4.6, authenticity: 93 },
  { month: 'Dec', engagement: 4.8, authenticity: 94 },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  currentUser,
  contactInfo,
  onUpdateContactInfo,
  onNavigateLogin,
  onNavigateRegister,
  onExploreDashboard,
  onLaunchDiscovery,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global KOL Search Bar state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedPlatform, setSelectedPlatform] = useState<'All' | 'Instagram' | 'TikTok' | 'YouTube'>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [followersRange, setFollowersRange] = useState<'All' | 'Nano' | 'Micro' | 'Macro' | 'Mega'>('All');
  const [audienceLocation, setAudienceLocation] = useState('');

  // Editable Contact Info state
  const [editingContact, setEditingContact] = useState(false);
  const [draftContact, setDraftContact] = useState<ContactInfoConfig>(contactInfo);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLaunchDiscovery({
      search: searchQuery,
      country: selectedCountry,
      regionTab: selectedCountry === 'Indonesia' ? 'Indonesia' : 'All',
      platform: selectedPlatform,
      category: selectedCategory as DiscoveryFilters['category'],
      followersRange,
      audienceLocation,
    });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateContactInfo(draftContact);
    setEditingContact(false);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.includes('@') || !contactForm.message.trim()) {
      setContactError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setContactError('');
    setContactSubmitted(true);
    setContactForm({ name: '', email: '', message: '' });
  };

  const problems = [
    {
      icon: BarChart3,
      title: 'Hard to Measure Campaign Effectiveness',
      desc: 'Brand and PR teams struggle to connect creator impressions with real campaign impact across platforms.',
    },
    {
      icon: Users,
      title: 'High Followers Don’t Guarantee Engagement',
      desc: 'Large follower counts often mask low comment quality, weak reach velocity, and passive audiences.',
    },
    {
      icon: Eye,
      title: 'Unclear Audience Response to Content',
      desc: 'Without comment sentiment categorization, teams miss whether reactions are positive, neutral, or critical.',
    },
    {
      icon: ShieldAlert,
      title: 'Fake Followers & Suspicious Patterns',
      desc: 'Unverified follower spikes and bot engagement undermine PR credibility and waste campaign budgets.',
    },
    {
      icon: GitCompare,
      title: 'Difficulty Comparing Multiple Candidates',
      desc: 'Evaluating several KOLs side-by-side by niche, audience fit, and engagement takes hours manually.',
    },
  ];

  const features = [
    {
      num: '01',
      icon: Compass,
      title: 'KOL Discovery & Filtering',
      desc: 'Search and filter creators across Indonesia and international markets by country, platform, niche, location, and follower tier.',
      actionLabel: 'Open Discovery',
      onClick: () => onLaunchDiscovery({}),
    },
    {
      num: '02',
      icon: ShieldCheck,
      title: 'KOL Analytics & Credibility Check',
      desc: 'Evaluate engagement rate, likes, comments, audience demographics, and potential suspicious engagement indicators.',
      actionLabel: 'Inspect Analytics',
      onClick: onExploreDashboard,
    },
    {
      num: '03',
      icon: GitCompare,
      title: 'KOL Matching & Comparison',
      desc: 'Compute weighted campaign match scores and compare multiple candidates side-by-side on niche, audience, and performance.',
      actionLabel: 'Compare KOLs',
      onClick: onExploreDashboard,
    },
    {
      num: '04',
      icon: HeartHandshake,
      title: 'KOL Shortlist & Collaboration Management',
      desc: 'Save top candidates, manage contact records, update collaboration stages, and track outreach history cleanly.',
      actionLabel: 'Manage Shortlist',
      onClick: onExploreDashboard,
    },
    {
      num: '05',
      icon: LineChart,
      title: 'KOL Reputation & Campaign Monitoring',
      desc: 'Monitor audience sentiment, reputation indicators, reach, impressions, and post-campaign collaboration outcomes.',
      actionLabel: 'Monitor Campaigns',
      onClick: onExploreDashboard,
    },
  ];

  const steps = [
    {
      step: '01',
      icon: Search,
      title: 'Input Influencer Data',
      desc: 'Enter an influencer username or search across our curated Indonesian & global KOL directory.',
    },
    {
      step: '02',
      icon: Activity,
      title: 'Analyze Data',
      desc: 'Our analytics engine processes performance trends, credibility signals, sentiment, and audience fit.',
    },
    {
      step: '03',
      icon: CheckCircle2,
      title: 'Get Insights',
      desc: 'Review clear visual insights in your dashboard, shortlist top matches, and export PDF reports.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F0] text-[#263329]">
      {/* Sticky Clean White Navigation Bar (Evernest-inspired) */}
      <div className="sticky top-0 z-40 px-3 sm:px-6 pt-3 pb-2 bg-[#F7F7F0]/85 backdrop-blur-md">
        <header className="max-w-7xl mx-auto bg-white rounded-2xl border border-[#A5B68C]/30 shadow-sm px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315C35] rounded-xl"
          >
            <FindMyKOLLogo size="sm" />
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#263329]/80">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="hover:text-[#315C35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="hover:text-[#315C35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="hover:text-[#315C35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="hover:text-[#315C35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hover:text-[#315C35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('global-search')}
              aria-label="Jump to KOL Search"
              className="p-2.5 rounded-xl text-[#223D32] hover:bg-[#E6EDDC] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            {currentUser ? (
              <button
                type="button"
                onClick={onExploreDashboard}
                className="px-5 py-2.5 rounded-xl bg-[#315C35] text-white text-sm font-medium hover:bg-[#223D32] transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2"
              >
                Open Dashboard
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onNavigateLogin}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-[#223D32] hover:bg-[#E6EDDC]/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={onNavigateRegister}
                  className="px-5 py-2.5 rounded-xl bg-[#315C35] text-white text-sm font-medium hover:bg-[#223D32] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Get Started
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-xl text-[#223D32] hover:bg-[#E6EDDC] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 max-w-7xl mx-auto bg-white rounded-2xl border border-[#A5B68C]/30 shadow-lg p-4 space-y-2">
            {[
              { label: 'Home', id: 'home' },
              { label: 'Features', id: 'features' },
              { label: 'How It Works', id: 'how-it-works' },
              { label: 'About Us', id: 'about' },
              { label: 'Contact', id: 'contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#263329] hover:bg-[#E6EDDC]/60 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-[#E6EDDC] flex items-center gap-2">
              {currentUser ? (
                <button
                  type="button"
                  onClick={onExploreDashboard}
                  className="w-full py-2.5 rounded-xl bg-[#315C35] text-white text-sm font-medium cursor-pointer"
                >
                  Open Dashboard
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onNavigateLogin}
                    className="flex-1 py-2.5 rounded-xl border border-[#A5B68C] text-[#223D32] text-sm font-medium cursor-pointer"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={onNavigateRegister}
                    className="flex-1 py-2.5 rounded-xl bg-[#315C35] text-white text-sm font-medium cursor-pointer"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* HERO SECTION (Evernest-inspired sunlit forest canvas) */}
      <section id="home" className="px-3 sm:px-6 pt-2">
        <div className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden shadow-lg border border-[#A5B68C]/30 min-h-[560px] flex items-center">
          {/* Forest background image */}
          <img
            src={ASSETS.heroForest}
            alt="Sunlit forest landscape representing FindMyKOL natural clarity"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Measured gradient scrim for WCAG contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#162921]/90 via-[#223D32]/72 to-[#223D32]/40" />

          <div className="relative z-10 w-full px-6 sm:px-12 pt-12 pb-24 lg:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 text-white"
            >
              <p className="text-sm font-medium text-[#E6EDDC] tracking-wide mb-3">
                Your KOL, Your Call.
              </p>
              <h1
                className="font-display font-bold leading-[1.1] tracking-tight text-white mb-4"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', textWrap: 'balance' }}
              >
                Make Every Influencer{' '}
                <span className="text-[#C7DBA9]">Campaign Count.</span>
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#E6EDDC] mb-3">
                Analyze Smarter. Choose Better. Grow Bigger.
              </p>
              <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed mb-8">
                Analisis performa influencer, pahami interaksi audiens, dan temukan strategi pemasaran yang lebih tepat bersama FindMyKOL.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={currentUser ? onExploreDashboard : onNavigateRegister}
                  className="px-6 py-3.5 rounded-xl bg-[#315C35] hover:bg-[#3F7344] text-white text-sm font-semibold shadow-md transition-all duration-200 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer border border-[#A5B68C]/35"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('features')}
                  className="px-6 py-3.5 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-md text-white text-sm font-medium border border-white/30 transition-all duration-200 whitespace-nowrap cursor-pointer"
                >
                  Explore Features
                </button>
              </div>
            </motion.div>

            {/* Right Visual: Background-Removed Koala Mascot in Green Puffer Jacket + Floating Analytics */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative flex items-center justify-center py-2"
            >
              <TransparentKoala
                src={ASSETS.koalaLaptop}
                alt="FindMyKOL Koala mascot wearing a green puffer jacket analyzing KOL data on a laptop"
                className="w-72 h-72 sm:w-88 sm:h-88"
                fallbackPose="laptop"
                floatAmplitude={16}
              />

              {/* Floating Analytics Card 1: Engagement Rate */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                className="hidden sm:block absolute -left-4 top-3 bg-white/92 backdrop-blur-md rounded-2xl p-3.5 shadow-lg border border-[#A5B68C]/35 w-44 z-10"
              >
                <p className="text-[11px] font-medium text-[#6F874B]">Engagement Rate</p>
                <div className="flex items-baseline justify-between mt-0.5">
                  <span className="text-xl font-bold text-[#223D32] font-mono-tabular">4.8%</span>
                  <span className="text-xs font-medium text-[#315C35]">+0.6%</span>
                </div>
                <div className="h-10 mt-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={HERO_MINI_CHART}>
                      <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#315C35"
                        fill="#E6EDDC"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Floating Analytics Card 2: Followers & Audience Score */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="hidden sm:block absolute -right-3 bottom-4 bg-white/92 backdrop-blur-md rounded-2xl p-3.5 shadow-lg border border-[#A5B68C]/35 w-48"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-[11px] font-medium text-[#6F874B]">Audience Score</p>
                    <p className="text-lg font-bold text-[#223D32] font-mono-tabular">94%</p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-[#E6EDDC] flex items-center justify-center text-[#315C35]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>
                <div className="pt-2 border-t border-[#E6EDDC] flex items-center justify-between text-xs text-[#263329]/75">
                  <span>Followers Stats</span>
                  <span className="font-semibold text-[#223D32] font-mono-tabular">12.8M+</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* GLOBAL KOL SEARCH BAR (Evernest-inspired prominent floating search bar below Hero) */}
        <div id="global-search" className="max-w-6xl mx-auto -mt-14 relative z-20 px-2 sm:px-4">
          <form
            onSubmit={handleGlobalSearchSubmit}
            className="bg-white rounded-3xl shadow-xl border border-[#A5B68C]/35 p-5 sm:p-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#223D32]">
                Find the Perfect KOL for Your Campaign.
              </h2>
              <span className="text-xs text-[#6F874B] font-medium">
                {GLOBAL_KOL_DATABASE.length} Curated Profiles · Indonesia & Global
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              {/* Search Influencer */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-medium text-[#263329]/70 mb-1">
                  Search Influencer
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#6F874B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Name or @username..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm text-[#263329] focus:outline-none focus:border-[#315C35]"
                  />
                </div>
              </div>

              {/* Country */}
              <div>
                <label className="block text-xs font-medium text-[#263329]/70 mb-1">
                  Country
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm text-[#263329] focus:outline-none focus:border-[#315C35]"
                >
                  <option value="All">All Countries</option>
                  {ALL_COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              {/* Social Media Platform */}
              <div>
                <label className="block text-xs font-medium text-[#263329]/70 mb-1">
                  Platform
                </label>
                <select
                  value={selectedPlatform}
                  onChange={(e) =>
                    setSelectedPlatform(e.target.value as 'All' | 'Instagram' | 'TikTok' | 'YouTube')
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm text-[#263329] focus:outline-none focus:border-[#315C35]"
                >
                  <option value="All">All Platforms</option>
                  {ALL_PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category / Niche */}
              <div>
                <label className="block text-xs font-medium text-[#263329]/70 mb-1">
                  Category / Niche
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm text-[#263329] focus:outline-none focus:border-[#315C35]"
                >
                  <option value="All">All Categories</option>
                  {ALL_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Followers Range */}
              <div>
                <label className="block text-xs font-medium text-[#263329]/70 mb-1">
                  Followers Range
                </label>
                <select
                  value={followersRange}
                  onChange={(e) =>
                    setFollowersRange(
                      e.target.value as 'All' | 'Nano' | 'Micro' | 'Macro' | 'Mega'
                    )
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm text-[#263329] focus:outline-none focus:border-[#315C35]"
                >
                  <option value="All">Any Size</option>
                  <option value="Nano">Nano (&lt;10K)</option>
                  <option value="Micro">Micro (10K–100K)</option>
                  <option value="Macro">Macro (100K–1M)</option>
                  <option value="Mega">Mega (1M+)</option>
                </select>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[#E6EDDC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1 max-w-md">
                <MapPin className="w-4 h-4 text-[#6F874B] shrink-0" />
                <input
                  type="text"
                  value={audienceLocation}
                  onChange={(e) => setAudienceLocation(e.target.value)}
                  placeholder="Audience Location (e.g., Jakarta, Malaysia, United States)..."
                  className="w-full px-3 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-sm text-[#263329] focus:outline-none focus:border-[#315C35]"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shadow-sm"
              >
                Find My KOL
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-sm font-medium text-[#6F874B] mb-2">Why Data Matters</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#223D32]" style={{ textWrap: 'balance' }}>
            Make Better Decisions with Data.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {problems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-white rounded-2xl p-6 border border-[#A5B68C]/30 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E6EDDC] text-[#315C35] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#223D32] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#263329]/75 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#6F874B] mb-2">Core Capabilities</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#223D32]" style={{ textWrap: 'balance' }}>
              Everything You Need to Find Your Perfect KOL.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onLaunchDiscovery({})}
            className="text-sm font-semibold text-[#315C35] hover:text-[#223D32] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            Browse Full Directory
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <motion.div
                key={feat.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`${spanClass} bg-white rounded-2xl p-6 sm:p-7 border border-[#A5B68C]/35 shadow-sm flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#E6EDDC] text-[#315C35] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-[#6F874B]">
                      {feat.num}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#223D32] mb-2.5">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#263329]/75 leading-relaxed mb-6">{feat.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={feat.onClick}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315C35] hover:text-[#223D32] cursor-pointer"
                >
                  {feat.actionLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-[#E6EDDC]/60 border-y border-[#A5B68C]/25 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-sm font-medium text-[#6F874B] mb-2">Simple Workflow</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#223D32]">
              How FindMyKOL Works.
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Connector Line on Desktop */}
            <div
              className="hidden md:block absolute top-12 left-[18%] right-[18%] h-0.5 bg-[#A5B68C]/60"
              aria-hidden="true"
            />
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="relative z-10 bg-white rounded-2xl p-7 border border-[#A5B68C]/35 shadow-sm text-center"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-[#315C35] text-white flex items-center justify-center mb-5 shadow-sm">
                    <Icon className="w-7 h-7" />
                  </div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#6F874B] mb-1">
                    Step {s.step}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#223D32] mb-2.5">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[#263329]/75 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DASHBOARD PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-[#6F874B] mb-2">Live Workspace Preview</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#223D32]">
              Clarity Across Every Campaign Metric.
            </h2>
          </div>
          <button
            type="button"
            onClick={onExploreDashboard}
            className="px-6 py-3 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-sm"
          >
            Explore Dashboard
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-[#A5B68C]/35 shadow-md p-6 sm:p-8">
          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="rounded-2xl bg-[#F7F7F0] p-5 border border-[#A5B68C]/25">
              <p className="text-xs font-medium text-[#6F874B] mb-1">Total Influencers Analyzed</p>
              <p className="text-2xl font-bold text-[#223D32] font-mono-tabular">
                <CountUpNumber target={1248} />
              </p>
              <p className="text-xs text-[#263329]/65 mt-1">Indonesia & Global cohorts</p>
            </div>
            <div className="rounded-2xl bg-[#F7F7F0] p-5 border border-[#A5B68C]/25">
              <p className="text-xs font-medium text-[#6F874B] mb-1">Average Engagement Rate</p>
              <p className="text-2xl font-bold text-[#223D32] font-mono-tabular">
                <CountUpNumber target={4.6} decimals={1} suffix="%" />
              </p>
              <p className="text-xs text-[#263329]/65 mt-1">Across IG, TikTok & YouTube</p>
            </div>
            <div className="rounded-2xl bg-[#F7F7F0] p-5 border border-[#A5B68C]/25">
              <p className="text-xs font-medium text-[#6F874B] mb-1">Total Audience</p>
              <p className="text-2xl font-bold text-[#223D32] font-mono-tabular">
                <CountUpNumber target={526} suffix="M+" />
              </p>
              <p className="text-xs text-[#263329]/65 mt-1">Combined curated reach</p>
            </div>
            <div className="rounded-2xl bg-[#E6EDDC]/70 p-5 border border-[#A5B68C]/35">
              <p className="text-xs font-medium text-[#315C35] mb-1">Audience Authenticity Score</p>
              <p className="text-2xl font-bold text-[#223D32] font-mono-tabular">
                <CountUpNumber target={93} suffix="%" />
              </p>
              <p className="text-xs text-[#315C35]/80 mt-1">Simulated baseline index</p>
            </div>
          </div>

          {/* Chart + Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-2xl bg-[#F7F7F0] p-5 border border-[#A5B68C]/25">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#223D32]">
                    Influencer Performance Trend
                  </h3>
                  <p className="text-xs text-[#263329]/65">
                    6-month engagement rate (%) & authenticity progression
                  </p>
                </div>
                <TrendingUp className="w-5 h-5 text-[#315C35]" />
              </div>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={PREVIEW_TREND}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EDDC" />
                    <XAxis dataKey="month" stroke="#6F874B" fontSize={12} />
                    <YAxis stroke="#6F874B" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: '12px',
                        border: '1px solid #A5B68C',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="engagement"
                      name="Avg Engagement (%)"
                      stroke="#315C35"
                      fill="#A5B68C"
                      fillOpacity={0.35}
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#F7F7F0] p-5 border border-[#A5B68C]/25 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[#223D32] mb-4">
                  Recent Analysis Activity
                </h3>
                <div className="divide-y divide-[#A5B68C]/25">
                  {[
                    { name: 'Jerome Polin', action: 'Credibility & Sentiment Check', meta: 'Indonesia · 93% Authentic' },
                    { name: 'Khairul Aming', action: 'Engagement Benchmark', meta: 'Malaysia · 7.4% ER' },
                    { name: 'Marques Brownlee', action: 'Tech Campaign Match', meta: 'United States · 97% Authentic' },
                    { name: 'Tasya Farasya', action: 'Beauty Shortlist Review', meta: 'Indonesia · 3.9% ER' },
                  ].map((act) => (
                    <div key={act.name} className="py-3 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#223D32]">{act.name}</p>
                        <p className="text-xs text-[#263329]/70">{act.action}</p>
                      </div>
                      <span className="text-xs font-mono-tabular text-[#315C35] whitespace-nowrap">
                        {act.meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={onExploreDashboard}
                className="mt-4 w-full py-2.5 rounded-xl bg-white border border-[#A5B68C]/50 text-sm font-semibold text-[#223D32] hover:bg-[#E6EDDC] transition-colors cursor-pointer"
              >
                Sign In to Run Custom Analysis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION (Evernest-style split Soft Mint container) */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-[#E6EDDC]/65 rounded-3xl border border-[#A5B68C]/35 p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <TransparentKoala
              src={ASSETS.koalaFriendly}
              alt="Friendly FindMyKOL Koala mascot in green puffer jacket"
              className="w-64 h-64 sm:w-80 sm:h-80"
              fallbackPose="wave"
              floatAmplitude={12}
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#6F874B] mb-2">Welcome to FindMyKOL</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#223D32] mb-4">
              About FindMyKOL.
            </h2>
            <p className="text-base sm:text-lg text-[#263329]/85 leading-relaxed mb-6">
              FindMyKOL dikembangkan oleh tim mahasiswa yang berfokus pada pemanfaatan teknologi dan analisis data untuk membantu meningkatkan efektivitas strategi pemasaran digital.
            </p>
            <p className="text-sm text-[#263329]/75 leading-relaxed mb-7">
              Dirancang khusus untuk brand, praktisi Public Relations (PR), staf humas perusahaan, agensi kehumasan, digital marketer, dan social media strategist agar dapat menyeleksi KOL secara objektif, transparan, dan terstruktur.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreDashboard}
                className="px-6 py-3 rounded-xl bg-[#315C35] text-white text-sm font-semibold hover:bg-[#223D32] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                Try FindMyKOL Now
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('team')}
                className="text-sm font-semibold text-[#223D32] hover:text-[#315C35] inline-flex items-center gap-1 cursor-pointer"
              >
                Meet the Team
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM BEHIND FINDMYKOL */}
      <section id="team" className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-medium text-[#6F874B] mb-2">Creators & Builders</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#223D32]">
            Team Behind FindMyKOL
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <motion.div
              key={member.id}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl p-6 border border-[#A5B68C]/35 shadow-sm flex flex-col items-center text-center"
            >
              <div className="mb-4">
                <ChibiAvatar memberId={member.id} name={member.name} className="w-32 h-32" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#223D32] mb-1">
                {member.name}
              </h3>
              <p className="text-xs font-medium text-[#6F874B]">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="relative rounded-3xl overflow-hidden bg-[#223D32] text-white p-8 sm:p-14 text-center shadow-lg">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4" style={{ textWrap: 'balance' }}>
              Ready to Find Your Perfect KOL?
            </h2>
            <p className="text-sm sm:text-base text-[#E6EDDC] mb-8 leading-relaxed">
              Start analyzing and make smarter influencer marketing decisions with FindMyKOL.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={currentUser ? onExploreDashboard : onNavigateRegister}
                className="px-6 py-3.5 rounded-xl bg-[#6F874B] hover:bg-[#315C35] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer shadow-sm"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onExploreDashboard}
                className="px-6 py-3.5 rounded-xl bg-white text-[#223D32] hover:bg-[#E6EDDC] text-sm font-semibold transition-colors cursor-pointer"
              >
                Try FindMyKOL
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & FOOTER */}
      <footer id="contact" className="bg-white border-t border-[#A5B68C]/30 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E6EDDC]">
            {/* Brand + Editable Contact Info */}
            <div className="lg:col-span-5 space-y-4">
              <FindMyKOLLogo size="md" />
              <p className="text-sm font-medium text-[#6F874B]">Your KOL, Your Call.</p>
              <p className="text-sm text-[#263329]/75 max-w-md leading-relaxed">
                Platform pencarian, analisis performa, pengecekan kredibilitas, dan monitoring kampanye KOL untuk tim PR dan digital marketing.
              </p>

              <div className="pt-2 space-y-2.5">
                <div className="flex items-center justify-between max-w-sm">
                  <span className="text-xs font-semibold text-[#223D32]">
                    Contact Details (Editable)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftContact(contactInfo);
                      setEditingContact(!editingContact);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#315C35] hover:underline cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    {editingContact ? 'Cancel' : 'Edit Info'}
                  </button>
                </div>

                {editingContact ? (
                  <form onSubmit={handleSaveContact} className="space-y-2 max-w-sm bg-[#F7F7F0] p-3.5 rounded-2xl border border-[#A5B68C]/35">
                    <input
                      type="text"
                      value={draftContact.email}
                      onChange={(e) => setDraftContact({ ...draftContact, email: e.target.value })}
                      placeholder="Set contact email..."
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#A5B68C]/40 text-xs"
                    />
                    <input
                      type="text"
                      value={draftContact.instagram}
                      onChange={(e) => setDraftContact({ ...draftContact, instagram: e.target.value })}
                      placeholder="Set Instagram handle..."
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#A5B68C]/40 text-xs"
                    />
                    <input
                      type="text"
                      value={draftContact.office}
                      onChange={(e) => setDraftContact({ ...draftContact, office: e.target.value })}
                      placeholder="Set campus / city location..."
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#A5B68C]/40 text-xs"
                    />
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-[#315C35] text-white text-xs font-medium cursor-pointer"
                    >
                      Save Contact Info
                    </button>
                  </form>
                ) : (
                  <div className="space-y-2 text-sm text-[#263329]/80">
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#315C35]" />
                      <span>{contactInfo.email || 'Set team email via Edit Info'}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Instagram className="w-4 h-4 text-[#315C35]" />
                      <span>{contactInfo.instagram || 'Set Instagram handle via Edit Info'}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#315C35]" />
                      <span>{contactInfo.office || 'Set location via Edit Info'}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Navigation Links */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-display font-bold text-base text-[#223D32]">Navigation</h4>
              <ul className="space-y-2.5 text-sm text-[#263329]/75">
                <li>
                  <button type="button" onClick={() => scrollToSection('about')} className="hover:text-[#315C35] cursor-pointer">
                    About Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('features')} className="hover:text-[#315C35] cursor-pointer">
                    Features
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('how-it-works')} className="hover:text-[#315C35] cursor-pointer">
                    How It Works
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onLaunchDiscovery({})} className="hover:text-[#315C35] cursor-pointer">
                    Global KOL Directory
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onExploreDashboard} className="hover:text-[#315C35] cursor-pointer">
                    Analytics Dashboard
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Message Form */}
            <div className="lg:col-span-4">
              <h4 className="font-display font-bold text-base text-[#223D32] mb-3">
                Send a Message
              </h4>
              {contactSubmitted ? (
                <div className="rounded-2xl bg-[#E6EDDC] p-5 border border-[#A5B68C]/40">
                  <p className="text-sm font-semibold text-[#223D32] mb-1">
                    Message Received
                  </p>
                  <p className="text-xs text-[#263329]/80 mb-3">
                    Thank you for reaching out to the FindMyKOL team.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSubmitted(false)}
                    className="text-xs font-semibold text-[#315C35] hover:underline cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-2.5">
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-sm focus:outline-none focus:border-[#315C35]"
                  />
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="Your Email"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-sm focus:outline-none focus:border-[#315C35]"
                  />
                  <textarea
                    rows={2}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Campaign or inquiry notes..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-sm focus:outline-none focus:border-[#315C35]"
                  />
                  {contactError && <p className="text-xs text-[#B85D43]">{contactError}</p>}
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#315C35] text-white text-sm font-medium hover:bg-[#223D32] transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#263329]/65">
            <p>© {new Date().getFullYear()} FindMyKOL — Your KOL, Your Call. All rights reserved.</p>
            <p>Built by FindMyKOL Development Team</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
