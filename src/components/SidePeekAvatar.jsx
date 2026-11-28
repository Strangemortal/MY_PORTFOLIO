import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerSakuga } from './SakugaCanvas';

const PEEKS = [
  {
    side: 'right',
    pose: 'wave',
    hoverPose: 'cool',
    bubble: 'Hey! Exploring my work?',
    href: '#projects',
  },
  {
    side: 'left',
    pose: 'thinking',
    hoverPose: 'coding',
    bubble: 'Check out ComplaintLens!',
    href: '#projects',
  },
  {
    side: 'right',
    pose: 'welcome',
    hoverPose: 'heart',
    bubble: 'Open to 2027 SWE & AI roles',
    href: '#contact',
  },
  {
    side: 'left',
    pose: 'excited',
    hoverPose: 'thumbsup',
    bubble: '2x IEEE & IJCA Author!',
    href: '#achievements',
  },
];

export default function SidePeekAvatar({ enabled = true }) {
  const [visible, setVisible] = useState(false);
  const [peekIndex, setPeekIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let showTimer = null;
    let hideTimer = null;
    let loopTimer = null;

    const triggerPeek = () => {
      setVisible(true);
      hideTimer = setTimeout(() => {
        setVisible(false);
        setPeekIndex((prev) => (prev + 1) % PEEKS.length);
      }, 5500);
    };

    // First peek 6s after entering site, then every 16s
    showTimer = setTimeout(() => {
      triggerPeek();
      loopTimer = setInterval(triggerPeek, 16000);
    }, 6000);

    return () => {
      if (showTimer) clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
      if (loopTimer) clearInterval(loopTimer);
    };
  }, [enabled]);

  const current = PEEKS[peekIndex];
  const isRight = current.side === 'right';
  const activePose = hovered ? current.hoverPose : current.pose;

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    triggerSakuga(rect.left + rect.width / 2, rect.top + rect.height / 2, 'burst');
    setVisible(false);
  };

  return (
    <div className="hidden md:block fixed inset-0 z-40 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {visible && (
          <motion.a
            key={`${peekIndex}-${current.side}`}
            href={current.href}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={handleClick}
            initial={{
              x: isRight ? 180 : -180,
              rotate: isRight ? -18 : 18,
              opacity: 0,
            }}
            animate={{
              x: isRight ? 18 : -18,
              rotate: isRight ? -12 : 12,
              opacity: 1,
            }}
            exit={{
              x: isRight ? 180 : -180,
              rotate: isRight ? -18 : 18,
              opacity: 0,
            }}
            whileHover={{
              x: isRight ? 4 : -4,
              rotate: isRight ? -6 : 6,
              scale: 1.05,
            }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className={`pointer-events-auto fixed bottom-16 ${
              isRight ? 'right-0' : 'left-0'
            } flex items-end gap-2 cursor-pointer select-none group`}
          >
            {isRight && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mb-20 px-3.5 py-2 rounded-2xl rounded-br-sm bg-[#faedcd]/95 dark:bg-[#211e1a]/95 backdrop-blur-md border-[1.5px] border-[#ccd5ae] dark:border-[#ccd5ae]/25 shadow-xl text-xs font-mono font-semibold text-[#2c251d] dark:text-[#fefae0] whitespace-nowrap group-hover:border-[#d4a373] transition-colors"
              >
                {current.bubble}
              </motion.div>
            )}

            <div className="relative w-28 h-36">
              <AnimatePresence>
                <motion.img
                  key={activePose}
                  src={`/avatars/${activePose}.png`}
                  alt={`Bharat peeking ${activePose}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.22 }}
                  className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)] dark:drop-shadow-[0_12px_24px_rgba(16,185,129,0.25)] pointer-events-none"
                />
              </AnimatePresence>
            </div>

            {!isRight && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mb-20 px-3.5 py-2 rounded-2xl rounded-bl-sm bg-[#faedcd]/95 dark:bg-[#211e1a]/95 backdrop-blur-md border-[1.5px] border-[#ccd5ae] dark:border-[#ccd5ae]/25 shadow-xl text-xs font-mono font-semibold text-[#2c251d] dark:text-[#fefae0] whitespace-nowrap group-hover:border-[#d4a373] transition-colors"
              >
                {current.bubble}
              </motion.div>
            )}
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
