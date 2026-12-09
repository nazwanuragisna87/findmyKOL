import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ASSETS, FindMyKOLLogo } from './KoalaMascot';
import { TransparentKoala } from './TransparentKoala';

interface WelcomeIntroProps {
  onStart: () => void;
}

export const WelcomeIntro: React.FC<WelcomeIntroProps> = ({ onStart }) => {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1250;
    let frameId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45 }}
      className="fixed inset-0 z-50 bg-[#F7F7F0] flex flex-col items-center justify-center px-6 text-center overflow-hidden"
    >
      {/* Subtle Nature Ambient Glow */}
      <div
        className="absolute w-[520px] h-[520px] rounded-full bg-[#E6EDDC] blur-3xl opacity-75 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-lg w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-4"
        >
          <FindMyKOLLogo size="lg" />
        </motion.div>

        {/* Background-Removed Floating Animated Koala */}
        <TransparentKoala
          src={ASSETS.koalaFriendly}
          alt="FindMyKOL Koala mascot welcoming you"
          className="w-64 h-64 sm:w-72 sm:h-72 my-2"
          fallbackPose="wave"
          floatAmplitude={16}
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-3 space-y-2"
        >
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#223D32]">
            Your KOL, Your Call.
          </h1>
          <p className="text-sm text-[#263329]/75 max-w-md mx-auto leading-relaxed">
            Platform pencarian, analisis kredibilitas, sentimen audiens, dan monitoring kampanye influencer marketing.
          </p>
        </motion.div>

        {/* Loading Progress -> Get Started CTA */}
        <div className="mt-8 w-full max-w-xs flex flex-col items-center">
          {!ready ? (
            <div className="w-full space-y-2">
              <div className="w-full h-2 rounded-full bg-[#E6EDDC] overflow-hidden">
                <div
                  className="h-full bg-[#315C35] rounded-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs font-mono-tabular text-[#6F874B]">
                Memuat FindMyKOL... {progress}%
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-3 w-full"
            >
              <button
                type="button"
                onClick={onStart}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#315C35] hover:bg-[#223D32] text-white text-sm font-semibold shadow-lg transition-all duration-200 inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                Mulai Aplikasi
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#6F874B]">
                Klik untuk masuk ke halaman utama FindMyKOL
              </span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
