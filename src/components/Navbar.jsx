import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Laptop, ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#achievements' },
  ];

  return (
    <motion.header
      initial={{ y: -48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:pt-5 pointer-events-none"
    >
      <nav
        className={`pointer-events-auto flex items-center justify-between gap-3 sm:gap-6 px-3 sm:px-4 py-2 rounded-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#faedcd]/90 dark:bg-[#211e1a]/90 backdrop-blur-xl border-[1.5px] border-[#ccd5ae] dark:border-[#ccd5ae]/25 shadow-[0_12px_40px_rgba(44,37,29,0.1)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
            : 'bg-[#faedcd]/75 dark:bg-[#211e1a]/75 backdrop-blur-md border-[1.5px] border-[#ccd5ae]/80 dark:border-[#ccd5ae]/15 shadow-sm'
        }`}
      >
        {/* Brand with Interactive Avatar */}
        <a
          href="#"
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
          className="group flex items-center gap-2.5 text-[#2c251d] dark:text-[#fefae0] font-heading font-bold text-sm tracking-tight pl-1 pr-2"
        >
          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-[#e9edc9] dark:bg-[#2c2721] ring-2 ring-[#d4a373]/60 group-hover:ring-[#d4a373] transition-all">
            <img
              src={logoHovered ? '/avatars/cool.png' : '/avatars/wave.png'}
              alt="Bharat Bhushan"
              className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-110"
            />
          </div>
          <span className="hidden sm:inline font-bold tracking-tight">
            Bharat<span className="text-[#b57c46] dark:text-[#d4a373]">.dev</span>
          </span>
        </a>

        {/* Navigation links */}
        <div className="hidden md:flex items-center gap-1 text-xs font-medium text-[#6b6154] dark:text-[#c7bfa8]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full hover:text-[#2c251d] dark:hover:text-[#fefae0] hover:bg-[#e9edc9]/70 dark:hover:bg-[#ccd5ae]/10 transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Theme Switcher & CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="flex items-center p-0.5 rounded-full border border-[#ccd5ae] dark:border-[#ccd5ae]/20 bg-[#fefae0]/80 dark:bg-[#161412]/90">
            <button
              onClick={() => setTheme('light')}
              title="Light Theme"
              aria-label="Light Theme"
              className={`p-1.5 rounded-full transition-all ${
                theme === 'light'
                  ? 'bg-[#d4a373] text-[#fefae0] shadow-sm'
                  : 'text-[#6b6154] hover:text-[#2c251d] dark:hover:text-[#fefae0]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme('system')}
              title="System Theme"
              aria-label="System Theme"
              className={`p-1.5 rounded-full transition-all ${
                theme === 'system'
                  ? 'bg-[#2c251d] dark:bg-[#d4a373] text-[#fefae0] dark:text-[#161412] shadow-sm'
                  : 'text-[#6b6154] dark:text-[#c7bfa8] hover:text-[#2c251d] dark:hover:text-[#fefae0]'
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme('dark')}
              title="Dark Theme"
              aria-label="Dark Theme"
              className={`p-1.5 rounded-full transition-all ${
                theme === 'dark'
                  ? 'bg-[#d4a373] text-[#161412] shadow-sm'
                  : 'text-[#6b6154] dark:text-[#c7bfa8] hover:text-[#2c251d] dark:hover:text-[#fefae0]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
          </div>

          <MagneticButton
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#2c251d] dark:bg-[#d4a373] text-[#fefae0] dark:text-[#161412] hover:bg-[#d4a373] dark:hover:bg-[#ccd5ae] transition-all shadow-sm"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>
      </nav>
    </motion.header>
  );
}
