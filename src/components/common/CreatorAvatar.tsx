import React, { useState } from 'react';
import { Platform } from '../../types/kol';

export const CREATOR_PHOTO_MAP: Record<string, string> = {
  'Jerome Polin': '/src/assets/images/creator_portrait_id_edu_1796786157974.jpg',
  'Tasya Farasya': '/src/assets/images/creator_portrait_id_beauty_1796786158036.jpg',
  'Song Ji-a (Freezia)': '/src/assets/images/creator_portrait_asia_lifestyle_1796786158010.jpg',
  'Khairul Aming': '/src/assets/images/creator_portrait_asia_food_1796786158396.jpg',
  'Marques Brownlee': '/src/assets/images/creator_portrait_intl_tech_1796786159113.jpg',
  'Emma Chamberlain': '/src/assets/images/creator_portrait_intl_fashion_1796786158992.jpg',
};

interface PortraitStyle {
  gender: 'male' | 'female';
  skin: string;
  hair: string;
  shirt: string;
  glasses?: boolean;
}

const DEFAULT_PORTRAIT_STYLES: Record<string, PortraitStyle> = {
  'Raditya Dika': { gender: 'male', skin: '#D49A7A', hair: '#1E1B18', shirt: '#315C35', glasses: true },
  'David Brendi (GadgetIn)': { gender: 'male', skin: '#DBAA8B', hair: '#1F1D1B', shirt: '#223D32', glasses: true },
  'Felicia Putri Tjiasaka': { gender: 'female', skin: '#E4B89B', hair: '#261D19', shirt: '#315C35' },
  'Jessica Jane': { gender: 'female', skin: '#E9C2A8', hair: '#2B201C', shirt: '#6F874B' },
  'Ayla Dimitri': { gender: 'female', skin: '#D59C7C', hair: '#241B17', shirt: '#223D32' },
  'KIMPRO': { gender: 'male', skin: '#ECC4AA', hair: '#1D1B1A', shirt: '#315C35' },
  'Naomi Watanabe': { gender: 'female', skin: '#E4B79C', hair: '#1A1615', shirt: '#6F874B' },
  'JianHao Tan': { gender: 'male', skin: '#E3B699', hair: '#211D1B', shirt: '#223D32' },
  'Pearwah Nichaphat': { gender: 'female', skin: '#E6B99E', hair: '#2E211B', shirt: '#315C35' },
  'Ranz & Niana': { gender: 'male', skin: '#D7A180', hair: '#1D1917', shirt: '#6F874B' },
  'Li Ziqi': { gender: 'female', skin: '#ECC5AD', hair: '#1B1817', shirt: '#223D32' },
  'MrBeast': { gender: 'male', skin: '#EAC0A7', hair: '#4A382B', shirt: '#315C35' },
  'Patricia Bright': { gender: 'female', skin: '#8D583B', hair: '#1B1513', shirt: '#6F874B' },
  'Chloe Ting': { gender: 'female', skin: '#E4B699', hair: '#241C18', shirt: '#223D32' },
  'Linus Tech Tips': { gender: 'male', skin: '#EBC2A8', hair: '#5A4332', shirt: '#315C35' },
};

interface CreatorAvatarProps {
  name: string;
  bg: string;
  accent: string;
  flag: string;
  platform?: Platform;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'card';
  photoUrl?: string;
  portraitStyle?: PortraitStyle;
}

export const CreatorAvatar: React.FC<CreatorAvatarProps> = ({
  name,
  bg,
  flag,
  size = 'md',
  photoUrl,
  portraitStyle,
}) => {
  const [imgError, setImgError] = useState(false);

  const resolvedPhoto = photoUrl || CREATOR_PHOTO_MAP[name];
  const style = portraitStyle || DEFAULT_PORTRAIT_STYLES[name] || {
    gender: 'male',
    skin: '#DBAA8B',
    hair: '#221C19',
    shirt: '#315C35',
  };

  const sizeMap = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
    xl: 'w-24 h-24',
    card: 'w-full h-44',
  };

  const radiusMap = {
    sm: 'rounded-xl',
    md: 'rounded-2xl',
    lg: 'rounded-2xl',
    xl: 'rounded-3xl',
    card: 'rounded-2xl',
  };

  const flagSizeMap = {
    sm: 'text-[11px] -bottom-0.5 -right-0.5 px-1',
    md: 'text-xs -bottom-1 -right-1 px-1.5 py-0.5',
    lg: 'text-sm -bottom-1 -right-1 px-1.5 py-0.5',
    xl: 'text-base -bottom-1 -right-1 px-2 py-0.5',
    card: 'text-sm bottom-2.5 right-2.5 px-2 py-1',
  };

  return (
    <div className={`relative ${size === 'card' ? 'w-full block' : 'inline-flex shrink-0'}`}>
      <div
        className={`${sizeMap[size]} ${radiusMap[size]} overflow-hidden flex items-center justify-center shadow-sm border border-[#A5B68C]/35 select-none`}
        style={{ backgroundColor: bg }}
      >
        {resolvedPhoto && !imgError ? (
          <img
            src={resolvedPhoto}
            alt={`Portrait of ${name}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <svg
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-label={`Portrait illustration of ${name}`}
          >
            <rect width="120" height="120" fill={bg} />
            {/* Soft background arc */}
            <circle cx="60" cy="68" r="46" fill="#A5B68C" opacity="0.18" />

            {/* Back hair for female */}
            {style.gender === 'female' && (
              <path
                d="M32 54C32 32 45 20 60 20C75 20 88 32 88 54L91 88C82 94 38 94 29 88L32 54Z"
                fill={style.hair}
              />
            )}

            {/* Shoulders / Shirt */}
            <path
              d="M24 120C25 94 40 84 60 84C80 84 95 94 96 120H24Z"
              fill={style.shirt}
            />
            <path d="M51 85L60 95L69 85" stroke="#F7F7F0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Neck */}
            <rect x="53" y="72" width="14" height="15" rx="6" fill={style.skin} />

            {/* Ears */}
            <circle cx="38" cy="54" r="5" fill={style.skin} />
            <circle cx="82" cy="54" r="5" fill={style.skin} />

            {/* Face */}
            <ellipse cx="60" cy="53" rx="21" ry="23" fill={style.skin} />

            {/* Hair */}
            {style.gender === 'male' ? (
              <path
                d="M38 49C38 30 48 21 61 21C74 21 82 31 82 48C78 37 69 33 59 33C49 33 43 38 38 49Z"
                fill={style.hair}
              />
            ) : (
              <path
                d="M38 50C38 30 48 22 60 22C72 22 82 30 82 50C77 38 69 34 60 32C51 34 43 38 38 50Z"
                fill={style.hair}
              />
            )}

            {/* Eyes & Brows */}
            <circle cx="51" cy="53" r="2.4" fill="#263329" />
            <circle cx="69" cy="53" r="2.4" fill="#263329" />
            <path d="M46 47C48.5 45.5 53 45.5 55 47" stroke="#2D231E" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M65 47C67 45.5 71.5 45.5 74 47" stroke="#2D231E" strokeWidth="1.8" strokeLinecap="round" />

            {/* Glasses if applicable */}
            {style.glasses && (
              <>
                <circle cx="51" cy="53" r="6.5" stroke="#223D32" strokeWidth="1.5" fill="none" />
                <circle cx="69" cy="53" r="6.5" stroke="#223D32" strokeWidth="1.5" fill="none" />
                <line x1="57.5" y1="53" x2="62.5" y2="53" stroke="#223D32" strokeWidth="1.5" />
              </>
            )}

            {/* Nose & Warm Smile */}
            <path d="M60 54V59" stroke="#8C5D47" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
            <path d="M54.5 64C57 67 63 67 65.5 64" stroke="#6B3E2E" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <span
        className={`absolute ${flagSizeMap[size]} bg-white rounded-lg shadow-sm border border-[#E6EDDC] leading-none`}
        aria-hidden="true"
      >
        {flag}
      </span>
    </div>
  );
};
