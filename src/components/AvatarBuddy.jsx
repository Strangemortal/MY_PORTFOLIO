import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerSakuga } from './SakugaCanvas';

export default function AvatarBuddy({
  defaultPose = 'wave',
  hoverPose = 'thumbsup',
  clickPose = 'excited',
  label = '',
  hoverLabel = '',
  size = 'md',
  className = '',
}) {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const activePose = clicked ? clickPose : hovered ? hoverPose : defaultPose;
  const activeText = hovered && hoverLabel ? hoverLabel : label;

  const sizeClasses = {
    xs: 'w-8 h-8',
    sm: 'w-12 h-12',
    md: 'w-16 h-16 sm:w-20 sm:h-20',
    lg: 'w-24 h-24 sm:w-28 sm:h-28',
  };

  const handleMouseEnter = (e) => {
    setHovered(true);
    const rect = e.currentTarget.getBoundingClientRect();
    triggerSakuga(rect.left + rect.width / 2, rect.top + rect.height / 2, 'sparkle');
  };

  const handleClick = (e) => {
    setClicked(true);
    const rect = e.currentTarget.getBoundingClientRect();
    triggerSakuga(rect.left + rect.width / 2, rect.top + rect.height / 2, 'burst');
    setTimeout(() => setClicked(false), 900);
  };

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      whileHover={{ y: -4, scale: 1.06 }}
      whileTap={{ scaleX: 1.12, scaleY: 0.86 }}
      transition={{ type: 'spring', stiffness: 450, damping: 18 }}
      className={`group relative inline-flex items-center gap-3 cursor-pointer select-none ${className}`}
    >
      <div className={`relative ${sizeClasses[size]} flex items-center justify-center shrink-0`}>
        {/* Subtle warm glow on hover */}
        <div
          className={`absolute inset-1 rounded-full bg-[#d4a373]/30 blur-md transition-opacity duration-300 pointer-events-none ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <AnimatePresence>
          <motion.img
            key={activePose}
            src={`/avatars/${activePose}.png`}
            alt={`Bharat avatar ${activePose}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 m-auto w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_8px_16px_rgba(16,185,129,0.2)] pointer-events-none"
          />
        </AnimatePresence>
      </div>

      {activeText && (
        <motion.span
          layout
          className="px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-[#faedcd]/90 dark:bg-[#211e1a]/90 border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-[#2c251d] dark:text-[#fefae0] shadow-sm group-hover:border-[#d4a373] group-hover:text-[#9c6631] dark:group-hover:text-[#d4a373] transition-colors whitespace-nowrap"
        >
          {activeText}
        </motion.span>
      )}
    </motion.div>
  );
}
