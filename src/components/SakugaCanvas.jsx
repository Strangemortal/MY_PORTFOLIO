import React, { useEffect, useRef } from 'react';

const SFX_WORDS = ['ドン!', 'キラッ!', 'バシッ!', 'シュッ!', 'ポン!'];
const PALETTE = ['#d4a373', '#ccd5ae', '#e9edc9', '#b5835a', '#9eb07a'];

export function triggerSakuga(x, y, type = 'burst') {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('sakuga:fx', { detail: { x, y, type } })
  );
}

export default function SakugaCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = null;
    const particles = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnFx = (x, y, type) => {
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];

      // Impact ring
      particles.push({
        kind: 'ring',
        x,
        y,
        r: 4,
        maxR: type === 'sparkle' ? 28 : 44,
        alpha: 0.9,
        color,
      });

      // Anime spikes / speed lines
      const count = type === 'sparkle' ? 6 : 10;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 2.5 + Math.random() * 4.5;
        particles.push({
          kind: i % 2 === 0 ? 'spark' : 'puff',
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 3 + Math.random() * 5,
          alpha: 1,
          color: i % 3 === 0 ? '#d4a373' : color,
          rot: angle,
        });
      }

      // Manga SFX lettering on click bursts
      if (type === 'burst' || type === 'sfx') {
        const word = SFX_WORDS[Math.floor(Math.random() * SFX_WORDS.length)];
        particles.push({
          kind: 'sfx',
          x: x + (Math.random() - 0.5) * 24,
          y: y - 16,
          vy: -1.4,
          text: word,
          alpha: 1,
          color: '#d4a373',
          rot: (Math.random() - 0.5) * 0.28,
        });
      }
    };

    const onFx = (e) => {
      const { x, y, type } = e.detail || {};
      if (typeof x === 'number' && typeof y === 'number') {
        spawnFx(x, y, type);
      }
    };

    window.addEventListener('sakuga:fx', onFx);

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        if (p.kind === 'ring') {
          p.r += (p.maxR - p.r) * 0.22;
          p.alpha -= 0.055;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (p.kind === 'spark') {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.92;
          p.vy *= 0.92;
          p.alpha -= 0.045;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(p.size * 1.8, 0);
          ctx.lineTo(-p.size * 0.6, p.size * 0.5);
          ctx.lineTo(-p.size * 0.6, -p.size * 0.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'puff') {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.9;
          p.vy *= 0.9;
          p.size += 0.25;
          p.alpha -= 0.04;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha * 0.7;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'sfx') {
          p.y += p.vy;
          p.alpha -= 0.028;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.font = 'italic 900 15px "Outfit", system-ui, sans-serif';
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#ffffff';
          ctx.strokeText(p.text, 0, 0);
          ctx.fillStyle = p.color;
          ctx.fillText(p.text, 0, 0);
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('sakuga:fx', onFx);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[60] pointer-events-none"
      aria-hidden="true"
    />
  );
}
