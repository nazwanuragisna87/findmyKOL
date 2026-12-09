import React from 'react';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 'nazwa', name: 'Nazwa Nur Agisna', role: 'Development Team' },
  { id: 'zaskia', name: 'Zaskia Khoirunnisa', role: 'Development Team' },
  { id: 'ratu', name: 'Ratu Farah Dwi Fortuna', role: 'Development Team' },
  { id: 'putri', name: 'Putri Atifa', role: 'Development Team' },
  { id: 'chaleezza', name: 'Chaleezza Puteri Hariri', role: 'Development Team' },
  { id: 'triwahyuni', name: 'Triwahyuni', role: 'Development Team' },
];

interface ChibiConfig {
  bg: string;
  skin: string;
  skinShadow: string;
  hairColor: string;
  hairHighlight: string;
  eyeColor: string;
  outfitTop: string;
  outfitAccent: string;
  style: 'long-parted' | 'hijab' | 'wavy-glasses' | 'bun-leaf' | 'bob-clip' | 'half-ribbon';
  earrings?: boolean;
}

const CHIBI_CONFIGS: Record<string, ChibiConfig> = {
  nazwa: {
    bg: '#F7F7F0',
    skin: '#C98A68',
    skinShadow: '#B57352',
    hairColor: '#1E1916',
    hairHighlight: '#3A302B',
    eyeColor: '#241812',
    outfitTop: '#315C35',
    outfitAccent: '#E6EDDC',
    style: 'long-parted',
    earrings: true,
  },
  zaskia: {
    bg: '#E6EDDC',
    skin: '#DFAC8E',
    skinShadow: '#CA9374',
    hairColor: '#6F874B',
    hairHighlight: '#8CA366',
    eyeColor: '#2B1D15',
    outfitTop: '#223D32',
    outfitAccent: '#F7F7F0',
    style: 'hijab',
  },
  ratu: {
    bg: '#F7F7F0',
    skin: '#D69D7C',
    skinShadow: '#BF8464',
    hairColor: '#2D201A',
    hairHighlight: '#4E3A30',
    eyeColor: '#291B14',
    outfitTop: '#6F874B',
    outfitAccent: '#F7F7F0',
    style: 'wavy-glasses',
  },
  putri: {
    bg: '#E6EDDC',
    skin: '#E4B599',
    skinShadow: '#CE9B7D',
    hairColor: '#3B2820',
    hairHighlight: '#5A4136',
    eyeColor: '#241812',
    outfitTop: '#223D32',
    outfitAccent: '#A5B68C',
    style: 'bun-leaf',
  },
  chaleezza: {
    bg: '#F7F7F0',
    skin: '#D39776',
    skinShadow: '#BD7E5E',
    hairColor: '#201A18',
    hairHighlight: '#413530',
    eyeColor: '#231712',
    outfitTop: '#315C35',
    outfitAccent: '#FFFFFF',
    style: 'bob-clip',
    earrings: true,
  },
  triwahyuni: {
    bg: '#E6EDDC',
    skin: '#DCAA8B',
    skinShadow: '#C59071',
    hairColor: '#261C18',
    hairHighlight: '#483831',
    eyeColor: '#251812',
    outfitTop: '#6F874B',
    outfitAccent: '#E6EDDC',
    style: 'half-ribbon',
  },
};

export const ChibiAvatar: React.FC<{
  memberId: string;
  name: string;
  className?: string;
}> = ({ memberId, name, className = 'w-28 h-28' }) => {
  const c = CHIBI_CONFIGS[memberId] ?? CHIBI_CONFIGS.nazwa;

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Chibi avatar of ${name}`}
    >
      <circle cx="90" cy="90" r="88" fill={c.bg} stroke="#A5B68C" strokeWidth="1.5" />

      {/* Back Hair Layer */}
      {c.style === 'long-parted' && (
        <path
          d="M34 86C34 45 58 26 90 26C122 26 146 45 146 86L150 144C135 152 115 154 90 154C65 154 45 152 30 144L34 86Z"
          fill={c.hairColor}
        />
      )}
      {c.style === 'wavy-glasses' && (
        <path
          d="M36 82C36 45 58 27 90 27C122 27 144 45 144 82C149 102 146 128 134 138C122 142 58 142 46 138C34 128 31 102 36 82Z"
          fill={c.hairColor}
        />
      )}
      {c.style === 'bob-clip' && (
        <path
          d="M37 82C37 46 60 28 90 28C120 28 143 46 143 82L139 116C128 122 52 122 41 116L37 82Z"
          fill={c.hairColor}
        />
      )}
      {c.style === 'half-ribbon' && (
        <>
          <path
            d="M35 84C35 46 58 27 90 27C122 27 145 46 145 84L147 140C132 147 48 147 33 140L35 84Z"
            fill={c.hairColor}
          />
          <circle cx="90" cy="24" r="14" fill={c.hairColor} />
        </>
      )}
      {c.style === 'bun-leaf' && (
        <>
          <circle cx="90" cy="24" r="17" fill={c.hairColor} />
          <path d="M80 22C85 16 95 16 100 22" stroke={c.hairHighlight} strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M40 78C40 46 62 29 90 29C118 29 140 46 140 78L135 110H45L40 78Z"
            fill={c.hairColor}
          />
        </>
      )}
      {c.style === 'hijab' && (
        <path
          d="M34 86C34 42 58 23 90 23C122 23 146 42 146 86L144 135C128 146 108 150 90 150C72 150 52 146 36 135L34 86Z"
          fill={c.hairColor}
        />
      )}

      {/* Small Chibi Body & Casual Outfit */}
      <ellipse cx="90" cy="166" rx="34" ry="8" fill="#A5B68C" opacity="0.22" />
      {/* Legs */}
      <rect x="76" y="148" width="11" height="17" rx="5" fill={c.skin} />
      <rect x="93" y="148" width="11" height="17" rx="5" fill={c.skin} />
      {/* Shorts/Skirt */}
      <rect x="70" y="140" width="40" height="12" rx="4" fill={c.outfitAccent} stroke="#223D32" strokeWidth="1" />
      {/* Arms */}
      <rect x="61" y="121" width="10" height="22" rx="5" fill={c.skin} />
      <rect x="109" y="121" width="10" height="22" rx="5" fill={c.skin} />
      {/* Casual Top */}
      <path
        d="M66 122C66 115 74 111 90 111C106 111 114 115 114 122L116 143H64L66 122Z"
        fill={c.outfitTop}
      />
      {/* Collar detail */}
      <path d="M82 112L90 119L98 112" stroke={c.outfitAccent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Neck */}
      <rect x="85" y="103" width="10" height="12" rx="4" fill={c.skinShadow} />

      {/* Ears (if not hijab) */}
      {c.style !== 'hijab' && (
        <>
          <circle cx="43" cy="80" r="8" fill={c.skinShadow} />
          <circle cx="137" cy="80" r="8" fill={c.skinShadow} />
          {c.earrings && (
            <>
              <circle cx="43" cy="87" r="3" stroke="#E0B65E" strokeWidth="1.6" fill="none" />
              <circle cx="137" cy="87" r="3" stroke="#E0B65E" strokeWidth="1.6" fill="none" />
            </>
          )}
        </>
      )}

      {/* Chibi Head */}
      <ellipse cx="90" cy="75" rx="45" ry="39" fill={c.skin} />
      {/* Subtle chin shadow */}
      <path d="M62 102C72 112 108 112 118 102" stroke={c.skinShadow} strokeWidth="2" opacity="0.4" fill="none" />

      {/* Hijab Drape Frame */}
      {c.style === 'hijab' && (
        <>
          <path
            d="M42 78C42 44 62 29 90 29C118 29 138 44 138 78C138 55 120 42 90 42C60 42 42 55 42 78Z"
            fill={c.hairColor}
          />
          <path
            d="M48 92C58 114 122 114 132 92C128 118 112 132 90 132C68 132 52 118 48 92Z"
            fill={c.hairHighlight}
          />
          <circle cx="90" cy="116" r="2.5" fill="#F7F7F0" />
        </>
      )}

      {/* Expressive Big Chibi Eyes */}
      {/* Left Eye */}
      <ellipse cx="69" cy="79" rx="13.5" ry="12.5" fill="#FFFFFF" />
      <circle cx="71" cy="79" r="9.8" fill={c.eyeColor} />
      <circle cx="74" cy="75" r="3.4" fill="#FFFFFF" />
      <circle cx="67.5" cy="83" r="1.6" fill="#FFFFFF" opacity="0.85" />
      <path d="M55 74C60 65 78 65 83 74" stroke="#1E1612" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M56 71L52 67M60 67L57 62" stroke="#1E1612" strokeWidth="2" strokeLinecap="round" />

      {/* Right Eye */}
      <ellipse cx="111" cy="79" rx="13.5" ry="12.5" fill="#FFFFFF" />
      <circle cx="109" cy="79" r="9.8" fill={c.eyeColor} />
      <circle cx="112" cy="75" r="3.4" fill="#FFFFFF" />
      <circle cx="105.5" cy="83" r="1.6" fill="#FFFFFF" opacity="0.85" />
      <path d="M97 74C102 65 120 65 125 74" stroke="#1E1612" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M124 71L128 67M120 67L123 62" stroke="#1E1612" strokeWidth="2" strokeLinecap="round" />

      {/* Eyebrows */}
      <path d="M57 60C63 57 74 57 79 60" stroke="#3D2A20" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M101 60C106 57 117 57 123 60" stroke="#3D2A20" strokeWidth="2.8" strokeLinecap="round" />

      {/* Soft Rosy Blush (cheeks + nose tip like reference) */}
      <ellipse cx="61" cy="92" rx="10" ry="5.5" fill="#E47A74" opacity="0.55" />
      <ellipse cx="119" cy="92" rx="10" ry="5.5" fill="#E47A74" opacity="0.55" />
      <ellipse cx="90" cy="88" rx="5.5" ry="3.5" fill="#E47A74" opacity="0.42" />

      {/* Cute Smile */}
      <path d="M85.5 96.5C88 99 92 99 94.5 96.5" stroke="#4D2E23" strokeWidth="2" strokeLinecap="round" />

      {/* Front Hair & Accessories */}
      {c.style === 'long-parted' && (
        <>
          <path d="M90 36C72 36 46 50 43 74C47 58 67 45 90 42C113 45 133 58 137 74C134 50 108 36 90 36Z" fill={c.hairColor} />
          <line x1="90" y1="35" x2="90" y2="43" stroke={c.skin} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {c.style === 'wavy-glasses' && (
        <>
          <path d="M90 34C70 34 45 50 43 74C52 55 72 48 87 43C95 50 124 55 137 74C135 50 110 34 90 34Z" fill={c.hairColor} />
          {/* Minimalist round glasses */}
          <circle cx="69" cy="79" r="16.5" stroke="#223D32" strokeWidth="1.8" fill="none" />
          <circle cx="111" cy="79" r="16.5" stroke="#223D32" strokeWidth="1.8" fill="none" />
          <line x1="85.5" y1="79" x2="94.5" y2="79" stroke="#223D32" strokeWidth="1.8" />
        </>
      )}
      {c.style === 'bun-leaf' && (
        <>
          <path d="M90 36C66 36 46 52 44 73C52 55 70 46 90 45C110 46 128 55 136 73C134 52 114 36 90 36Z" fill={c.hairColor} />
          {/* Tiny botanical leaf clip */}
          <ellipse cx="122" cy="48" rx="6" ry="3.2" transform="rotate(-25 122 48)" fill="#6F874B" />
        </>
      )}
      {c.style === 'bob-clip' && (
        <>
          <path d="M84 35C62 35 45 50 43 73C54 55 72 47 94 44C116 47 130 58 137 73C134 48 112 35 84 35Z" fill={c.hairColor} />
          {/* Sage hair clip */}
          <rect x="54" y="49" width="12" height="4" rx="2" transform="rotate(-22 54 49)" fill="#A5B68C" />
        </>
      )}
      {c.style === 'half-ribbon' && (
        <>
          <path d="M90 36C66 36 45 52 43 74C54 55 74 47 90 44C106 47 126 55 137 74C135 52 114 36 90 36Z" fill={c.hairColor} />
          {/* Olive ribbon on crown */}
          <path d="M80 28L90 32L80 36Z" fill="#6F874B" />
          <path d="M100 28L90 32L100 36Z" fill="#6F874B" />
          <circle cx="90" cy="32" r="3" fill="#315C35" />
        </>
      )}
    </svg>
  );
};
