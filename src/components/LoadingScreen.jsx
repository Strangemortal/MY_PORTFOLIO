import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AVATAR_SEQUENCE = [
  { pose: 'wave', caption: 'Initializing Bharat.dev...' },
  { pose: 'welcome', caption: 'Loading AI & Computer Vision...' },
  { pose: 'excited', caption: 'Booting LangGraph Co-Pilots...' },
  { pose: 'thinking', caption: 'Compiling FastAPI & Django...' },
  { pose: 'laughing', caption: 'Warming up Robotics & OpenCV...' },
  { pose: 'heart', caption: 'Polishing UI & Sakuga VFX...' },
  { pose: 'thumbsup', caption: 'Running PyTest & CI/CD...' },
  { pose: 'focused', caption: 'Securing AES-256 Layers...' },
  { pose: 'cool', caption: 'Calibrating 3D Avatars...' },
  { pose: 'yawn', caption: 'Almost ready...' },
  { pose: 'shrug', caption: 'Packing 2x IEEE/IJCA Papers...' },
  { pose: 'coding', caption: 'Ready to launch!' },
];

export default function LoadingScreen({ onComplete }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalMs = 200;
    const timer = setInterval(() => {
      setIndex((prev) => {
        if (prev >= AVATAR_SEQUENCE.length - 1) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete?.();
          }, 350);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [onComplete]);

  const progress = Math.round(((index + 1) / AVATAR_SEQUENCE.length) * 100);
  const current = AVATAR_SEQUENCE[index];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        y: '-100%',
        opacity: 0.9,
        transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fefae0] dark:bg-[#161412] text-[#2c251d] dark:text-[#fefae0] px-6 select-none overflow-hidden"
    >
      {/* Subtle warm botanical ambient glow */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-[#d4a373]/30 via-[#ccd5ae]/30 to-[#faedcd]/20 blur-3xl pointer-events-none"
      />

      {/* Skip button */}
      <button
        onClick={() => onComplete?.()}
        className="absolute top-6 right-6 px-4 py-1.5 rounded-full border-[1.5px] border-[#ccd5ae] dark:border-[#ccd5ae]/25 text-xs font-mono font-semibold text-[#6b6154] dark:text-[#ccd5ae] hover:border-[#d4a373] hover:text-[#2c251d] dark:hover:text-[#fefae0] transition-colors"
      >
        Skip →
      </button>

      {/* Avatar Stage */}
      <div className="relative flex flex-col items-center">
        {/* Progress Badge */}
        <div className="mb-3 inline-flex items-center gap-2 px-3.5 py-1 rounded-full border-[1.5px] border-[#ccd5ae] dark:border-[#ccd5ae]/25 bg-[#faedcd]/85 dark:bg-[#211e1a]/85 backdrop-blur-md text-[11px] font-mono font-bold tracking-wider">
          <span className="w-2 h-2 rounded-full bg-[#d4a373] animate-ping" />
          <span>{progress}%</span>
          <span className="text-[#6b6154] dark:text-[#c7bfa8]">•</span>
          <span className="text-[#8c6239] dark:text-[#ccd5ae]">
            {index + 1}/{AVATAR_SEQUENCE.length}
          </span>
        </div>

        {/* One-by-One Animated 3D Avatar (seamless overlapping crossfade) */}
        <div className="relative w-52 h-72 flex items-center justify-center">
          <AnimatePresence>
            <motion.img
              key={current.pose}
              src={`/avatars/${current.pose}.png`}
              alt={`Loading avatar ${current.pose}`}
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.04, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 m-auto h-full w-auto object-contain drop-shadow-[0_18px_28px_rgba(29,26,74,0.2)] dark:drop-shadow-[0_18px_32px_rgba(16,185,129,0.28)] pointer-events-none"
            />
          </AnimatePresence>
        </div>

        {/* Ground Shadow */}
        <motion.div
          animate={{ scaleX: [0.85, 1.05, 0.85] }}
          transition={{ duration: 0.38, repeat: Infinity }}
          className="w-28 h-3 -mt-2 rounded-full bg-black/20 dark:bg-emerald-500/25 blur-sm"
        />

        {/* Dynamic Status Caption */}
        <div className="mt-6 h-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={current.caption}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="text-xs sm:text-sm font-mono font-semibold text-[#2c251d] dark:text-[#fefae0] tracking-wide"
            >
              {current.caption}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Sleek Progress Bar */}
        <div className="mt-4 w-56 h-2 rounded-full bg-[#e9edc9] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#d4a373] via-[#ccd5ae] to-[#d4a373] rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
