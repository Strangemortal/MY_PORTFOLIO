import React, { useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  AnimatePresence,
} from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { triggerSakuga } from './SakugaCanvas';

const poses = [
  { pose: 'wave', text: 'Hey! Welcome to my space' },
  { pose: 'welcome', text: 'Let’s build something great' },
  { pose: 'coding', text: 'Python • FastAPI • OpenCV' },
  { pose: 'excited', text: 'AI & Computer Vision' },
  { pose: 'thumbsup', text: 'Sub-millisecond systems' },
  { pose: 'cool', text: 'Bengaluru, India' },
];

export default function InteractiveAvatar() {
  const [poseIndex, setPoseIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [clickPulse, setClickPulse] = useState(0);

  // Mouse position relative to container center (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 200, damping: 20, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // 3D character tilt
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [16, -16]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);

  // Parallax translation
  const charX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const charY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  // Subtle scroll-driven 3D motion
  const { scrollY } = useScroll();
  const scrollRotate = useTransform(scrollY, [0, 500], [0, -5]);
  const scrollYShift = useTransform(scrollY, [0, 500], [0, 24]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleClick = (e) => {
    setClickPulse((prev) => prev + 1);
    setPoseIndex((prev) => (prev + 1) % poses.length);
    const rect = e.currentTarget.getBoundingClientRect();
    triggerSakuga(rect.left + rect.width / 2, rect.top + rect.height / 2, 'burst');
  };

  // Switch to 'cool' pose on hover if currently on default 'wave', otherwise show selected pose
  const currentItem =
    isHovered && poseIndex === 0
      ? { pose: 'cool', text: 'Hovering! Tap to switch poses' }
      : poses[poseIndex];

  return (
    <div
      className="relative w-full max-w-[380px] flex flex-col items-center select-none"
      style={{ perspective: 1200 }}
    >
      {/* Ambient warm tan & sage aura behind the floating character */}
      <motion.div
        animate={{
          scale: isHovered ? [1.05, 1.15, 1.05] : [1, 1.08, 1],
          opacity: isHovered ? 0.75 : 0.45,
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 w-72 h-72 rounded-full bg-gradient-to-tr from-[#d4a373]/40 via-[#ccd5ae]/30 to-[#faedcd]/20 blur-3xl pointer-events-none"
      />

      {/* Interactive 3D Stage */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={{
          rotateX,
          rotateY,
          rotateZ: scrollRotate,
          y: scrollYShift,
          transformStyle: 'preserve-3d',
        }}
        animate={
          clickPulse > 0
            ? {
                scale: [1, 0.94, 1.05, 1],
              }
            : undefined
        }
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative cursor-pointer flex flex-col items-center pt-10 pb-4 px-6"
      >
        {/* Floating 3D Greeting Bubble */}
        <motion.div
          style={{ transform: 'translateZ(60px)' }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-2 z-20"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentItem.text}
              initial={{ opacity: 0, y: -6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faedcd]/95 dark:bg-[#211e1a]/95 backdrop-blur-md border border-[#ccd5ae] dark:border-[#ccd5ae]/25 text-xs font-mono text-[#2c251d] dark:text-[#fefae0] shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" />
              <span>{currentItem.text}</span>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Transparent 3D Character with Pose Switching */}
        <motion.div
          style={{
            x: charX,
            y: charY,
            scale: isHovered ? 1.06 : 1,
            transform: 'translateZ(40px)',
          }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            scale: { duration: 0.3, ease: 'easeOut' },
          }}
          className="relative z-10 w-56 sm:w-60 md:w-68 h-[310px] sm:h-[330px] flex items-center justify-center"
        >
          <AnimatePresence>
            <motion.img
              key={currentItem.pose}
              src={`/avatars/${currentItem.pose}.png`}
              alt={`Bharat Bhushan 3D Avatar - ${currentItem.pose}`}
              initial={{ opacity: 0, scale: 0.96, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -4 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 m-auto h-full w-auto object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.28)] dark:drop-shadow-[0_24px_38px_rgba(16,185,129,0.22)] pointer-events-none"
            />
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Ground Shadow */}
        <motion.div
          animate={{
            scaleX: [1, 0.88, 1],
            opacity: [0.35, 0.2, 0.35],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-36 h-4 -mt-2 rounded-full bg-[#2c251d]/25 dark:bg-[#d4a373]/25 blur-md pointer-events-none"
        />

        {/* Compact Floating Stat Pills */}
        <div
          className="mt-5 flex items-center gap-2.5"
          style={{ transform: 'translateZ(30px)' }}
        >
          <span className="px-3 py-1 rounded-full bg-[#faedcd]/90 dark:bg-[#211e1a]/90 backdrop-blur-md border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-[11px] font-mono text-[#2c251d] dark:text-[#fefae0] shadow-sm">
            2x IEEE / IJCA
          </span>
          <span className="px-3 py-1 rounded-full bg-[#e9edc9]/90 dark:bg-[#211e1a]/90 backdrop-blur-md border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-[11px] font-mono text-[#6b7843] dark:text-[#ccd5ae] shadow-sm">
            2nd Cipher Quest
          </span>
        </div>
      </motion.div>
    </div>
  );
}
