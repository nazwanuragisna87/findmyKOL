import React, { useState } from 'react';
import { motion } from 'motion/react';

export const ASSETS = {
  heroForest: '/src/assets/images/hero_forest_sunlight_1796781796095.jpg',
  koalaLaptop: '/src/assets/images/koala_puffer_laptop_1796781797244.jpg',
  koalaFriendly: '/src/assets/images/koala_puffer_friendly_1796781795886.jpg',
};

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const FindMyKOLLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  showText = true,
}) => {
  const iconDim = size === 'sm' ? 34 : size === 'lg' ? 46 : 38;
  const textClass =
    size === 'sm'
      ? 'text-lg'
      : size === 'lg'
      ? 'text-2xl'
      : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="32" cy="32" r="30" fill="#E6EDDC" stroke="#A5B68C" strokeWidth="1.5" />
        {/* Puffer jacket shoulders */}
        <path
          d="M12 53C14 43 22 39 32 39C42 39 50 43 52 53C46.5 58.2 39.5 61 32 61C24.5 61 17.5 58.2 12 53Z"
          fill="#315C35"
        />
        <path
          d="M15 51C19 46 25 44 32 44C39 44 45 46 49 51"
          stroke="#223D32"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M21 44L23 58M43 44L41 58"
          stroke="#6F874B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Puffer collar */}
        <path
          d="M20 40C23 44 27 45.5 32 45.5C37 45.5 41 44 44 40"
          stroke="#223D32"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Ears */}
        <circle cx="15.5" cy="23" r="9.5" fill="#9AA59B" />
        <circle cx="15.5" cy="23" r="5.5" fill="#F2D7CD" />
        <circle cx="48.5" cy="23" r="9.5" fill="#9AA59B" />
        <circle cx="48.5" cy="23" r="5.5" fill="#F2D7CD" />
        {/* Head */}
        <ellipse cx="32" cy="27.5" rx="16.5" ry="14.5" fill="#AAB5AA" />
        {/* Rosy cheeks */}
        <ellipse cx="21" cy="32" rx="3.4" ry="2.2" fill="#E99B9B" opacity="0.65" />
        <ellipse cx="43" cy="32" rx="3.4" ry="2.2" fill="#E99B9B" opacity="0.65" />
        {/* Eyes */}
        <circle cx="24.5" cy="26" r="2.7" fill="#263329" />
        <circle cx="25.4" cy="25.1" r="0.9" fill="#FFFFFF" />
        <circle cx="39.5" cy="26" r="2.7" fill="#263329" />
        <circle cx="40.4" cy="25.1" r="0.9" fill="#FFFFFF" />
        {/* Nose */}
        <ellipse cx="32" cy="29.5" rx="3.5" ry="4.5" fill="#2D352E" />
        <ellipse cx="31" cy="28" rx="1" ry="1.3" fill="#5A645B" opacity="0.7" />
        {/* Friendly smile */}
        <path
          d="M28.5 35.5C29.7 37 34.3 37 35.5 35.5"
          stroke="#263329"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <span
          className={`font-display font-bold tracking-tight ${textClass} ${
            variant === 'light' ? 'text-white' : 'text-[#223D32]'
          }`}
        >
          FindMy<span className={variant === 'light' ? 'text-[#A5B68C]' : 'text-[#315C35]'}>KOL</span>
        </span>
      )}
    </span>
  );
};

export const KoalaVectorMascot: React.FC<{
  className?: string;
  pose?: 'wave' | 'laptop' | 'analyze';
}> = ({ className = 'w-40 h-40', pose = 'wave' }) => {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="FindMyKOL Koala Mascot"
    >
      {/* Soft sage shadow */}
      <ellipse cx="110" cy="198" rx="58" ry="10" fill="#A5B68C" opacity="0.3" />

      {/* Legs */}
      <ellipse cx="82" cy="176" rx="17" ry="16" fill="#98A499" />
      <ellipse cx="138" cy="176" rx="17" ry="16" fill="#98A499" />
      <ellipse cx="82" cy="182" rx="9" ry="7" fill="#5D665E" />
      <ellipse cx="138" cy="182" rx="9" ry="7" fill="#5D665E" />

      {/* Chubby body wearing oversized puffer jacket */}
      <path
        d="M55 128C55 104 78 92 110 92C142 92 165 104 165 128L170 162C170 172 152 178 110 178C68 178 50 172 50 162L55 128Z"
        fill="#315C35"
      />
      {/* Olive & Deep Pine quilted panels */}
      <path d="M55 132H165" stroke="#223D32" strokeWidth="3.5" />
      <path d="M52 152H168" stroke="#223D32" strokeWidth="3.5" />
      <rect x="64" y="134" width="28" height="16" rx="4" fill="#6F874B" opacity="0.85" />
      <rect x="128" y="134" width="28" height="16" rx="4" fill="#223D32" opacity="0.65" />
      <rect x="94" y="154" width="32" height="18" rx="4" fill="#6F874B" opacity="0.8" />
      {/* Zipper line */}
      <line x1="110" y1="102" x2="110" y2="176" stroke="#223D32" strokeWidth="3" />
      {/* Cream chest fur peek */}
      <path d="M98 100C102 114 118 114 122 100Z" fill="#F2EFE4" />

      {/* Puffer arms */}
      {pose === 'wave' ? (
        <>
          <g transform="rotate(-28 52 122)">
            <rect x="34" y="96" width="26" height="44" rx="13" fill="#315C35" stroke="#223D32" strokeWidth="2.5" />
            <circle cx="47" cy="92" r="10" fill="#AAB5AA" />
          </g>
          <g transform="rotate(14 165 124)">
            <rect x="155" y="114" width="24" height="42" rx="12" fill="#6F874B" stroke="#223D32" strokeWidth="2.5" />
            <circle cx="167" cy="156" r="9.5" fill="#AAB5AA" />
          </g>
        </>
      ) : (
        <>
          <rect x="44" y="114" width="26" height="40" rx="13" fill="#315C35" stroke="#223D32" strokeWidth="2.5" />
          <rect x="150" y="114" width="26" height="40" rx="13" fill="#6F874B" stroke="#223D32" strokeWidth="2.5" />
          <circle cx="66" cy="150" r="9.5" fill="#AAB5AA" />
          <circle cx="154" cy="150" r="9.5" fill="#AAB5AA" />
        </>
      )}

      {/* Puffer Collar */}
      <path
        d="M74 98C84 108 136 108 146 98"
        stroke="#223D32"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Fluffy Ears */}
      <circle cx="58" cy="58" r="26" fill="#9AA59B" />
      <circle cx="58" cy="58" r="15" fill="#F3D6CC" />
      <circle cx="162" cy="58" r="26" fill="#9AA59B" />
      <circle cx="162" cy="58" r="15" fill="#F3D6CC" />

      {/* Head */}
      <ellipse cx="110" cy="68" rx="46" ry="39" fill="#AAB5AA" />
      <ellipse cx="110" cy="54" rx="34" ry="20" fill="#B9C4B8" opacity="0.55" />

      {/* Eyebrows */}
      <path d="M79 52C83 49 90 49 93 52" stroke="#4D574E" strokeWidth="3" strokeLinecap="round" />
      <path d="M127 52C130 49 137 49 141 52" stroke="#4D574E" strokeWidth="3" strokeLinecap="round" />

      {/* Eyes */}
      <circle cx="87" cy="66" r="7.5" fill="#263329" />
      <circle cx="89.5" cy="63.5" r="2.6" fill="#FFFFFF" />
      <circle cx="133" cy="66" r="7.5" fill="#263329" />
      <circle cx="135.5" cy="63.5" r="2.6" fill="#FFFFFF" />

      {/* Soft Pink Cheeks */}
      <ellipse cx="75" cy="79" rx="10" ry="6.5" fill="#E99B9B" opacity="0.65" />
      <ellipse cx="145" cy="79" rx="10" ry="6.5" fill="#E99B9B" opacity="0.65" />

      {/* Nose */}
      <ellipse cx="110" cy="73" rx="9.5" ry="12.5" fill="#2B322C" />
      <ellipse cx="107" cy="68.5" rx="2.8" ry="4" fill="#5D665E" opacity="0.65" />

      {/* Friendly Mouth */}
      <path
        d="M99 88C103 95 117 95 121 88"
        stroke="#263329"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="#E98E8E"
      />

      {/* Laptop or Magnifier Overlay */}
      {pose === 'laptop' && (
        <g>
          <rect x="68" y="138" width="84" height="44" rx="7" fill="#F7F7F0" stroke="#223D32" strokeWidth="2.5" />
          <circle cx="110" cy="160" r="6" fill="#A5B68C" />
        </g>
      )}
      {pose === 'analyze' && (
        <g>
          <circle cx="152" cy="144" r="18" fill="#E6EDDC" stroke="#223D32" strokeWidth="3" />
          <path d="M144 149L150 142L155 146L161 138" stroke="#315C35" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="164" y1="158" x2="176" y2="170" stroke="#223D32" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

export const KoalaPhotoCard: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackPose?: 'wave' | 'laptop';
}> = ({ src, alt, className = '', fallbackPose = 'laptop' }) => {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className={`flex items-center justify-center bg-[#F7F7F0] ${className}`}>
        <KoalaVectorMascot className="w-4/5 h-4/5" pose={fallbackPose} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
};

export const KoalaLoadingState: React.FC<{
  title?: string;
  subtitle?: string;
}> = ({
  title = 'Koala is analyzing creator insights...',
  subtitle = 'Processing engagement patterns, audience signals, and credibility metrics.',
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-14 px-6 text-center bg-white/85 rounded-2xl border border-[#A5B68C]/35 shadow-sm">
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative mb-4"
      >
        <div className="absolute -inset-3 rounded-full border-2 border-dashed border-[#6F874B]/40 animate-spin" style={{ animationDuration: '9s' }} />
        <KoalaVectorMascot className="w-28 h-28 relative z-10" pose="analyze" />
      </motion.div>
      <h3 className="font-display text-xl font-semibold text-[#223D32] mb-1.5">{title}</h3>
      <p className="text-sm text-[#263329]/70 max-w-md">{subtitle}</p>
      <div className="mt-5 w-48 h-1.5 bg-[#E6EDDC] rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-[#315C35] rounded-full"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
};

export const KoalaEmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ title, description, actionLabel, onAction }) => {
  return (
    <div className="flex flex-col items-center justify-center py-14 px-6 text-center bg-white rounded-2xl border border-[#A5B68C]/30 shadow-sm">
      <KoalaVectorMascot className="w-32 h-32 mb-3" pose="wave" />
      <h3 className="font-display text-xl font-semibold text-[#223D32] mb-2">{title}</h3>
      <p className="text-sm text-[#263329]/70 max-w-md mb-6 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-5 py-2.5 rounded-xl bg-[#315C35] text-white text-sm font-medium hover:bg-[#223D32] transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
