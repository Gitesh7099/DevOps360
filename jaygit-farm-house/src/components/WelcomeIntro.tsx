import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

export function WelcomeIntro() {
  const { t } = useApp();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      window.sessionStorage.setItem('jaygit_intro_seen', '1');
      return false;
    }
    if (window.location.pathname !== '/') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return window.sessionStorage.getItem('jaygit_intro_seen') !== '1';
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem('jaygit_intro_seen', '1');
      setVisible(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [visible]);

  const handleSkip = () => {
    window.sessionStorage.setItem('jaygit_intro_seen', '1');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="JAYGIT Farm House Welcome"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#183D2B] text-[#F7F2E8] px-6 overflow-hidden"
        >
          {/* Illustrated rising sun + terraced fields + growing sprout */}
          <div className="relative w-56 h-44 mb-6 flex items-end justify-center">
            <svg viewBox="0 0 240 170" className="w-full h-full overflow-visible" aria-hidden="true">
              {/* Rising golden sun */}
              <motion.circle
                cx="120"
                cy="92"
                r="34"
                fill="#D4AF67"
                initial={{ cy: 132, opacity: 0 }}
                animate={{ cy: 76, opacity: 0.95 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Back hills */}
              <motion.path
                d="M10 132 Q72 86 135 112 T230 120 L230 165 L10 165 Z"
                fill="#29593F"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.25 }}
              />
              {/* Front terraced fields */}
              <motion.path
                d="M10 144 Q85 112 162 134 T230 136 L230 165 L10 165 Z"
                fill="#789461"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.4 }}
              />
              {/* Farmhouse silhouette */}
              <motion.g
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.65 }}
              >
                <path d="M96 116 L120 98 L144 116 H138 V130 H102 V116 Z" fill="#F7F2E8" />
                <rect x="116" y="120" width="8" height="10" fill="#183D2B" />
              </motion.g>
              {/* Growing botanical sprout */}
              <motion.path
                d="M120 156 C120 144 120 138 120 132 M120 142 C110 138 106 132 108 126 C115 128 119 135 120 142 Z M120 140 C130 136 134 130 132 124 C125 126 121 133 120 140 Z"
                stroke="#F7F2E8"
                strokeWidth="1.6"
                fill="#D4AF67"
                fillOpacity="0.45"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.75 }}
              />
            </svg>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.14em] text-center text-[#F7F2E8]"
          >
            JAYGIT FARM HOUSE
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-3 font-display italic text-lg sm:text-xl text-[#D4AF67] text-center"
          >
            &ldquo;Reconnect with Nature. Rediscover Life.&rdquo;
          </motion.p>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-10 px-5 py-2 text-xs tracking-wider uppercase text-[#F7F2E8]/80 hover:text-[#F7F2E8] border border-[#F7F2E8]/25 hover:border-[#D4AF67] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF67]"
          >
            {t.common.skipIntro}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
