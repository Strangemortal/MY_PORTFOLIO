import React from 'react';
import {
  Code2,
  Database,
  Layers,
  Cpu,
  Shield,
  Terminal,
  GitBranch,
  Workflow,
  Boxes,
  Zap,
  Sparkles,
} from 'lucide-react';

const row1 = [
  { name: 'Python', icon: <Code2 className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" /> },
  { name: 'OpenCV Computer Vision', icon: <Sparkles className="w-3.5 h-3.5 text-[#72824c] dark:text-[#ccd5ae]" /> },
  { name: 'LangChain & LangGraph', icon: <Zap className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" /> },
  { name: 'FastAPI & REST APIs', icon: <Workflow className="w-3.5 h-3.5 text-[#72824c] dark:text-[#ccd5ae]" /> },
  { name: 'Django Systems', icon: <Database className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" /> },
  { name: 'Graph ML & NetworkX', icon: <Cpu className="w-3.5 h-3.5 text-[#72824c] dark:text-[#ccd5ae]" /> },
  { name: 'Docker & DevOps', icon: <Layers className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" /> },
  { name: 'React.js Frontend', icon: <Boxes className="w-3.5 h-3.5 text-[#72824c] dark:text-[#ccd5ae]" /> },
];

const row2 = [
  { name: 'PostgreSQL & SQL', icon: <Database className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" /> },
  { name: 'Scikit-learn & NumPy', icon: <Cpu className="w-3.5 h-3.5 text-[#72824c] dark:text-[#ccd5ae]" /> },
  { name: 'GitHub Actions & CI/CD', icon: <GitBranch className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" /> },
  { name: 'PyTest Automated Testing', icon: <Terminal className="w-3.5 h-3.5 text-[#72824c] dark:text-[#ccd5ae]" /> },
  { name: 'Linux & Shell Scripting', icon: <Terminal className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" /> },
  { name: 'On-Device AI & Robotics', icon: <Zap className="w-3.5 h-3.5 text-[#72824c] dark:text-[#ccd5ae]" /> },
  { name: 'Cybersecurity & Steganography', icon: <Shield className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" /> },
  { name: 'IEEE & IJCA Author', icon: <Sparkles className="w-3.5 h-3.5 text-[#72824c] dark:text-[#ccd5ae]" /> },
];

export default function TechMarquee() {
  return (
    <div className="relative w-full py-10 overflow-hidden border-y border-[#ccd5ae] dark:border-[#ccd5ae]/15 bg-[#e9edc9]/65 dark:bg-[#1e1b17]/80 backdrop-blur-md">
      <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#fefae0] dark:from-[#161412] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#fefae0] dark:from-[#161412] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] mb-3.5">
        {[...row1, ...row1, ...row1].map((item, index) => (
          <div
            key={`row1-${index}`}
            className="flex items-center gap-2.5 mx-2 px-4 py-2 rounded-full border border-[#ccd5ae] dark:border-[#ccd5ae]/20 bg-[#fefae0] dark:bg-[#211e1a] text-[#2c251d] dark:text-[#fefae0] shadow-sm hover:border-[#d4a373] transition-all select-none cursor-default"
          >
            <span className="p-1 rounded-full bg-[#faedcd] dark:bg-[#2c2721]">
              {item.icon}
            </span>
            <span className="text-xs font-mono font-medium tracking-wide whitespace-nowrap">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused]">
        {[...row2, ...row2, ...row2].map((item, index) => (
          <div
            key={`row2-${index}`}
            className="flex items-center gap-2.5 mx-2 px-4 py-2 rounded-full border border-[#ccd5ae] dark:border-[#ccd5ae]/20 bg-[#fefae0] dark:bg-[#211e1a] text-[#2c251d] dark:text-[#fefae0] shadow-sm hover:border-[#d4a373] transition-all select-none cursor-default"
          >
            <span className="p-1 rounded-full bg-[#faedcd] dark:bg-[#2c2721]">
              {item.icon}
            </span>
            <span className="text-xs font-mono font-medium tracking-wide whitespace-nowrap">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
