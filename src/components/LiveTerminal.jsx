import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Cpu, GitCommit } from 'lucide-react';

export default function LiveTerminal() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full rounded-[24px] border border-zinc-200 dark:border-white/10 bg-white/95 dark:bg-[#111114]/95 backdrop-blur-xl p-5 sm:p-6 shadow-xl dark:shadow-[0_24px_60px_rgba(0,0,0,0.7)] font-mono text-xs text-zinc-800 dark:text-zinc-200">
      {/* Terminal Top Window Bar */}
      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-zinc-200 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-400 dark:bg-zinc-600" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span className="ml-2 text-zinc-500 dark:text-zinc-400 text-[11px] font-medium">
            bharat@node-core:~
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold tracking-widest uppercase">
            SYSTEM READY
          </span>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="space-y-3.5">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium">
          <span className="text-zinc-400">$</span>
          <span className="truncate">uvicorn complaintlens.main:app --workers 4</span>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/[0.06] space-y-2">
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5 font-medium text-zinc-900 dark:text-white">
              <Cpu className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              Vision &amp; AI Inference Pipeline
            </span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">3.42ms</span>
          </div>
          <div className="w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-1.5 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-300 rounded-full"
              initial={{ width: '40%' }}
              animate={{ width: ['40%', '88%', '74%', '95%'] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <div className="text-[11px] text-zinc-500 dark:text-zinc-400 flex justify-between">
            <span>On-device face recognition &amp; RAG</span>
            <span className="text-emerald-600 dark:text-emerald-400">285.3 req/s</span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/[0.06] space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5 font-medium text-zinc-900 dark:text-white">
              <Shield className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              E2EE Steganography Layer
            </span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">AES-256</span>
          </div>
          <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Payload verification: SHA-256 HMAC integrity active
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <GitCommit className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Latest: IEEE ECMI 2026 &amp; IJCA 2025</span>
          </div>
          <span>0.80ms SSR</span>
        </div>

        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium pt-1">
          <span className="text-zinc-400">$</span>
          <span>awaiting next instruction{dots}</span>
          <span className="w-2 h-4 bg-emerald-500 animate-pulse inline-block" />
        </div>
      </div>
    </div>
  );
}
