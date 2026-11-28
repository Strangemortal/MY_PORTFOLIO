import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { triggerSakuga } from './SakugaCanvas';

export default function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  strength = 0.28,
  ...props
}) {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 14, stiffness: 220, mass: 0.15 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    x.set((clientX - centerX) * strength);
    y.set((clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (e) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      triggerSakuga(rect.left + rect.width / 2, rect.top + rect.height / 2, 'burst');
    }
    if (onClick) onClick(e);
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      target={target}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: smoothX, y: smoothY }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scaleX: 1.1, scaleY: 0.86 }}
      transition={{ type: 'spring', stiffness: 500, damping: 18 }}
      className={`inline-flex items-center justify-center select-none cursor-pointer transition-colors ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
