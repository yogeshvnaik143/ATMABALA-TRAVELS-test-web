import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_CONFIG } from '../../config/business';

const SESSION_KEY = 'atmabala_intro_seen';

export function WelcomeIntro() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      setVisible(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [visible]);

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="welcome-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black px-6 text-white"
          role="dialog"
          aria-label="Atmabala Gokarna Welcome Sequence"
        >
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-6 top-6 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6500]"
          >
            Skip Intro
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            {/* Geometric 3D-lit Architectural Monogram */}
            <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-white/15 bg-[#0A0E17] shadow-2xl">
              <svg
                viewBox="0 0 80 80"
                className="h-14 w-14"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="atmabalaGold" x1="0" y1="0" x2="80" y2="80">
                    <stop offset="0%" stopColor="#FF6500" />
                    <stop offset="55%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#F8FAFC" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M40 10L68 64H54.5L40 34.5L25.5 64H12L40 10Z"
                  stroke="url(#atmabalaGold)"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.path
                  d="M27 52H53"
                  stroke="#FF6500"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.55 }}
                />
              </svg>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="text-2xl font-extrabold tracking-[0.18em] text-white sm:text-4xl"
            >
              ATMABALA GOKARNA
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="my-4 h-px w-48 origin-center bg-gradient-to-r from-transparent via-[#FF6500] to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="text-sm font-medium tracking-wide text-slate-300 sm:text-base"
            >
              {BUSINESS_CONFIG.tagline}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
