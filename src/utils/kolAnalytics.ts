import { jsPDF } from 'jspdf';
import {
  CampaignCriteria,
  Category,
  KOLProfile,
  MatchBreakdown,
  Platform,
} from '../types/kol';

export function formatCompactNumber(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'Data Unavailable';
  }
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(1)}B`;
  }
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1)}K`;
  }
  return value.toLocaleString('en-US');
}

export function formatEngagement(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'Data Unavailable';
  }
  return `${value.toFixed(1)}%`;
}

export function calculateMatchScore(
  kol: KOLProfile,
  criteria: CampaignCriteria
): MatchBreakdown {
  // 1. Niche Relevance (30%)
  let nicheScore = 62;
  if (criteria.category === 'All') {
    nicheScore = 88;
  } else if (kol.category === criteria.category) {
    nicheScore = 98;
  } else {
    const relatedMap: Partial<Record<Category, Category[]>> = {
      Beauty: ['Fashion', 'Lifestyle'],
      Fashion: ['Beauty', 'Lifestyle'],
      Lifestyle: ['Fashion', 'Beauty', 'Travel', 'Food'],
      Technology: ['Gaming', 'Education'],
      Gaming: ['Technology', 'Entertainment'],
      Food: ['Lifestyle', 'Travel'],
      Travel: ['Lifestyle', 'Food'],
      Education: ['Technology', 'Finance'],
      Finance: ['Education'],
      Entertainment: ['Gaming', 'Lifestyle'],
      Fitness: ['Lifestyle', 'Food'],
    };
    const related = relatedMap[criteria.category] ?? [];
    if (related.includes(kol.category)) {
      nicheScore = 78;
    } else {
      nicheScore = 52;
    }
  }

  // 2. Audience Compatibility (20%) — based on authenticity score & target audience keywords
  let audienceScore = Math.min(100, Math.max(55, kol.authenticityScore));
  const targetAudienceLower = criteria.targetAudience.toLowerCase();
  if (targetAudienceLower) {
    const demoString = `${kol.audienceDemographics.ageGroup} ${kol.audienceDemographics.genderSplit} ${kol.subNiches.join(' ')}`.toLowerCase();
    const keywords = targetAudienceLower.split(/[\s,]+/).filter((w) => w.length > 2);
    const hits = keywords.filter((kw) => demoString.includes(kw)).length;
    if (hits > 0) {
      audienceScore = Math.min(100, audienceScore + hits * 4);
    }
  }

  // 3. Platform Compatibility (20%)
  let platformScore = 85;
  if (criteria.platform === 'All') {
    platformScore = 92;
  } else if (kol.primaryPlatform === criteria.platform) {
    platformScore = 99;
  } else if (kol.platforms.includes(criteria.platform)) {
    platformScore = 82;
  } else {
    platformScore = 44;
  }

  // 4. Engagement Performance & Follower Fit (20%)
  const er = kol.engagementRate ?? 2.0;
  let engagementScore = 50;
  if (er >= criteria.minEngagementRate) {
    const excess = Math.min(3.5, er - criteria.minEngagementRate);
    engagementScore = Math.round(80 + (excess / 3.5) * 20);
  } else {
    const ratio = Math.max(0.2, er / Math.max(0.5, criteria.minEngagementRate));
    engagementScore = Math.round(ratio * 72);
  }

  // Follower range modifier inside engagement/scale component
  if (
    kol.followers >= criteria.targetFollowersMin &&
    kol.followers <= criteria.targetFollowersMax
  ) {
    engagementScore = Math.min(100, engagementScore + 5);
  } else {
    engagementScore = Math.max(40, engagementScore - 10);
  }

  // 5. Geographic Relevance (10%)
  let geoScore = 75;
  if (criteria.targetCountry === 'All' || !criteria.targetCountry) {
    geoScore = 90;
  } else if (kol.country.toLowerCase() === criteria.targetCountry.toLowerCase()) {
    geoScore = 100;
  } else if (
    kol.audienceLocation.toLowerCase().includes(criteria.targetCountry.toLowerCase())
  ) {
    geoScore = 82;
  } else if (criteria.targetCountry === 'Asia' && (kol.region === 'Indonesia' || kol.region === 'Asia')) {
    geoScore = 88;
  } else {
    geoScore = 48;
  }

  const totalScore = Math.round(
    nicheScore * 0.3 +
      audienceScore * 0.2 +
      platformScore * 0.2 +
      engagementScore * 0.2 +
      geoScore * 0.1
  );

  return {
    kolId: kol.id,
    totalScore,
    nicheScore,
    audienceScore,
    platformScore,
    engagementScore,
    geoScore,
  };
}

export function generateSimulatedProfileForUsername(
  rawUsername: string,
  preferredPlatform: Platform = 'Instagram'
): KOLProfile {
  const clean = rawUsername.trim().replace(/^@/, '') || 'creator_demo';
  let hash = 0;
  for (let i = 0; i < clean.length; i += 1) {
    hash = (hash * 31 + clean.charCodeAt(i)) % 100000;
  }

  const followers = 180000 + (hash % 4200) * 1000;
  const engagementRate = Number((2.4 + (hash % 42) / 10).toFixed(1));
  const avgLikes = Math.round(followers * (engagementRate / 100) * 0.88);
  const avgComments = Math.round(avgLikes * 0.032);
  const avgViews = Math.round(followers * 0.38);
  const authenticityScore = 78 + (hash % 18);
  const suspiciousAudiencePct = Number((100 - authenticityScore - 2.5).toFixed(1));

  const displayName = clean
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');

  return {
    id: `sim-${clean.toLowerCase()}`,
    name: displayName || clean,
    username: `@${clean.toLowerCase()}`,
    country: 'Indonesia',
    countryCode: 'ID',
    flag: '🇮🇩',
    region: 'Indonesia',
    primaryPlatform: preferredPlatform,
    platforms: [preferredPlatform, preferredPlatform === 'Instagram' ? 'TikTok' : 'Instagram'],
    category: 'Lifestyle',
    subNiches: ['Digital Storytelling', 'Daily Lifestyle'],
    followers,
    engagementRate,
    avgLikes,
    avgComments,
    avgViews,
    audienceLocation: 'Indonesia (78%), Malaysia (9%), Singapore (5%)',
    audienceDemographics: {
      ageGroup: '18–30 (69%)',
      genderSplit: 'Female 62% · Male 38%',
      topCities: ['Jakarta', 'Bandung', 'Surabaya'],
    },
    dataStatus: 'Simulated Data',
    dataSourceNote:
      'Generated simulated profile because live Instagram/TikTok/YouTube API credentials are not connected in this prototype.',
    lastUpdated: '2026-12-08',
    bio: `Simulated creator analysis profile for @${clean.toLowerCase()}. Metrics reflect algorithmic estimation for demonstration.`,
    avatarBg: '#E6EDDC',
    avatarAccent: '#223D32',
    estimatedRateUsd: Math.round((followers / 1000) * 1.4),
    authenticityScore,
    suspiciousAudiencePct: Math.max(2.1, suspiciousAudiencePct),
    credibilityIndicators: [
      {
        label: 'Engagement Consistency',
        status: engagementRate >= 3.2 ? 'Consistent Pattern' : 'Potential Risk',
        detail:
          engagementRate >= 3.2
            ? 'Simulated post-to-post engagement stays within healthy industry bands.'
            : 'Lower engagement variance detected relative to follower tier; verify recent reels.',
      },
      {
        label: 'Follower Spike Pattern',
        status: suspiciousAudiencePct > 10 ? 'Suspicious Pattern' : 'Consistent Pattern',
        detail:
          suspiciousAudiencePct > 10
            ? 'Estimated elevated inactive/bot-like pattern (>10%). Manual review recommended.'
            : 'Estimated audience growth aligns smoothly with content cadence.',
      },
    ],
    sentiment: {
      totalAnalyzed: 450,
      positivePct: 72 + (hash % 12),
      neutralPct: 18 - (hash % 6),
      negativePct: 10 - (hash % 6),
    },
    sampleComments: [
      {
        id: 'sim-c1',
        author: '@audience_one',
        text: 'Kontennya informatif dan visualnya rapi banget untuk referensi campaign.',
        sentiment: 'Positive',
        likes: 74,
        date: '1 day ago',
      },
      {
        id: 'sim-c2',
        author: '@brand_watcher',
        text: 'Bisa share detail produk yang dipakai di video ini?',
        sentiment: 'Neutral',
        likes: 21,
        date: '2 days ago',
      },
      {
        id: 'sim-c3',
        author: '@viewer_x',
        text: 'Caption-nya kurang jelas menjelaskan harga promo.',
        sentiment: 'Negative',
        likes: 8,
        date: '4 days ago',
      },
    ],
    recentContent: [
      {
        id: 'sim-p1',
        title: 'Lifestyle Daily Routine & Product Feature',
        platform: preferredPlatform,
        date: '2026-12-05',
        likes: Math.round(avgLikes * 1.12),
        comments: Math.round(avgComments * 1.15),
        views: Math.round(avgViews * 1.1),
        engagementRate: Number((engagementRate + 0.3).toFixed(1)),
      },
      {
        id: 'sim-p2',
        title: 'Weekend Story & Community Q&A',
        platform: preferredPlatform,
        date: '2026-11-29',
        likes: Math.round(avgLikes * 0.92),
        comments: Math.round(avgComments * 0.88),
        views: Math.round(avgViews * 0.85),
        engagementRate: Number((engagementRate - 0.2).toFixed(1)),
      },
    ],
    monthlyTrend: [
      { month: 'Jul', engagementRate: Number((engagementRate - 0.3).toFixed(1)), reach: Math.round(avgViews * 0.85), impressions: Math.round(avgViews * 1.15), followersGain: 4200 },
      { month: 'Aug', engagementRate: Number((engagementRate - 0.1).toFixed(1)), reach: Math.round(avgViews * 0.9), impressions: Math.round(avgViews * 1.22), followersGain: 4800 },
      { month: 'Sep', engagementRate, reach: Math.round(avgViews * 0.95), impressions: Math.round(avgViews * 1.28), followersGain: 5400 },
      { month: 'Oct', engagementRate: Number((engagementRate + 0.2).toFixed(1)), reach: Math.round(avgViews * 1.02), impressions: Math.round(avgViews * 1.35), followersGain: 6100 },
      { month: 'Nov', engagementRate: Number((engagementRate + 0.1).toFixed(1)), reach: Math.round(avgViews * 0.99), impressions: Math.round(avgViews * 1.32), followersGain: 5800 },
      { month: 'Dec', engagementRate, reach: avgViews, impressions: Math.round(avgViews * 1.34), followersGain: 5900 },
    ],
    contactEmail: `contact@${clean.toLowerCase()}.example`,
  };
}

export function exportKOLReportPDF(params: {
  kol: KOLProfile;
  matchBreakdown: MatchBreakdown;
  campaignName: string;
  collaborationStatus?: string;
}): void {
  const { kol, matchBreakdown, campaignName, collaborationStatus } = params;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Header Banner
  doc.setFillColor(34, 61, 50); // Deep Pine #223D32
  doc.rect(0, 0, 210, 34, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('FindMyKOL', 16, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(230, 237, 220);
  doc.text('Your KOL, Your Call. — Influencer Evaluation & Campaign Report', 16, 24);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-US')}`, 152, 16);

  let y = 46;

  // Creator Profile Block
  doc.setTextColor(38, 51, 41);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text(`${kol.name} (${kol.username})`, 16, y);
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(80, 95, 84);
  doc.text(
    `Country: ${kol.country}  |  Primary Platform: ${kol.primaryPlatform}  |  Category: ${kol.category}`,
    16,
    y
  );
  y += 6;
  doc.text(`Data Classification: ${kol.dataStatus} (Last Updated: ${kol.lastUpdated})`, 16, y);
  y += 10;

  // Performance Summary Box
  doc.setFillColor(247, 247, 240);
  doc.setDrawColor(165, 182, 140);
  doc.roundedRect(16, y, 178, 28, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(34, 61, 50);
  doc.text('Performance Overview', 22, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(38, 51, 41);
  doc.text(`Followers: ${formatCompactNumber(kol.followers)}`, 22, y + 16);
  doc.text(`Engagement Rate: ${formatEngagement(kol.engagementRate)}`, 75, y + 16);
  doc.text(`Avg. Likes: ${formatCompactNumber(kol.avgLikes)}`, 135, y + 16);
  doc.text(`Avg. Comments: ${formatCompactNumber(kol.avgComments)}`, 22, y + 23);
  doc.text(`Avg. Views: ${formatCompactNumber(kol.avgViews)}`, 75, y + 23);
  doc.text(`Authenticity Score: ${kol.authenticityScore}%`, 135, y + 23);

  y += 38;

  // Sentiment & Authenticity Section
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(34, 61, 50);
  doc.text('Sentiment & Audience Authenticity Analysis', 16, y);
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(38, 51, 41);
  doc.text(
    `Comments Analyzed: ${kol.sentiment.totalAnalyzed}  |  Positive: ${kol.sentiment.positivePct}%  |  Neutral: ${kol.sentiment.neutralPct}%  |  Negative: ${kol.sentiment.negativePct}%`,
    16,
    y
  );
  y += 6;
  doc.text(
    `Estimated Authentic Audience: ${kol.authenticityScore}%  |  Estimated Suspicious Pattern: ${kol.suspiciousAudiencePct}%`,
    16,
    y
  );
  y += 6;
  doc.text(`Primary Audience Location: ${kol.audienceLocation}`, 16, y);
  y += 6;
  doc.text(
    `Demographics: ${kol.audienceDemographics.ageGroup} (${kol.audienceDemographics.genderSplit})`,
    16,
    y
  );

  y += 12;

  // KOL Match Score Section
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(34, 61, 50);
  doc.text(`Campaign Match Evaluation — ${campaignName}`, 16, y);
  y += 7;

  doc.setFillColor(230, 237, 220);
  doc.roundedRect(16, y, 178, 24, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(49, 92, 53);
  doc.text(`Overall KOL Match Score: ${matchBreakdown.totalScore}%`, 22, y + 9);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(38, 51, 41);
  doc.text(
    `Niche: ${matchBreakdown.nicheScore}%  |  Audience: ${matchBreakdown.audienceScore}%  |  Platform: ${matchBreakdown.platformScore}%  |  Engagement: ${matchBreakdown.engagementScore}%  |  Geo: ${matchBreakdown.geoScore}%`,
    22,
    y + 18
  );

  y += 34;

  // Credibility & Monitoring Notes
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(34, 61, 50);
  doc.text('Credibility Indicators & Campaign Monitoring', 16, y);
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  kol.credibilityIndicators.forEach((ind) => {
    doc.setTextColor(49, 92, 53);
    doc.text(`• ${ind.label} [${ind.status}]:`, 18, y);
    y += 5;
    doc.setTextColor(65, 78, 69);
    const wrapped = doc.splitTextToSize(ind.detail, 170);
    doc.text(wrapped, 22, y);
    y += wrapped.length * 4.8 + 2;
  });

  if (collaborationStatus) {
    y += 2;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(34, 61, 50);
    doc.text(`Current Collaboration Stage: ${collaborationStatus}`, 16, y);
    y += 8;
  }

  // Disclaimer Footer
  doc.setDrawColor(210, 218, 200);
  doc.line(16, 268, 194, 268);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 112, 102);
  const disclaimer = doc.splitTextToSize(
    `Note: ${kol.dataSourceNote} Audience authenticity & credibility scores are analytical estimations based on available and simulated patterns, not direct verification of follower identities.`,
    178
  );
  doc.text(disclaimer, 16, 275);

  doc.save(`FindMyKOL-Report-${kol.username.replace('@', '')}.pdf`);
}
