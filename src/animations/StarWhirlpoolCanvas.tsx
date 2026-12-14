import React, { useEffect, useRef } from 'react';

export type WhirlpoolTheme = 'crimson' | 'adrian' | 'cosmic';

interface StarWhirlpoolCanvasProps {
  reducedMotion?: boolean;
  theme?: WhirlpoolTheme;
  warpBoost?: boolean;
  className?: string;
}

interface VortexStar {
  angle: number;
  radius: number;
  maxRadius: number;
  speed: number;
  size: number;
  hueType: 'primary' | 'secondary' | 'highlight';
  twinklePhase: number;
}

interface TouchBurst {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Interactive Star Whirlpool & Astrophage Swarm Canvas.
 * Recreates the swirling crimson Astrophage storm and Adrian bioluminescent vortex aesthetics
 * with real-time pointer/touch attraction and shockwave ripples.
 */
export const StarWhirlpoolCanvas: React.FC<StarWhirlpoolCanvasProps> = ({
  reducedMotion = false,
  theme = 'crimson',
  warpBoost = false,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const burstsRef = useRef<TouchBurst[]>([]);
  const warpBoostRef = useRef(warpBoost);
  warpBoostRef.current = warpBoost;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      burstsRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 6,
        alpha: 0.9,
      });
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    const maxR = Math.hypot(width, height) * 0.62;
    const starCount = 240;
    const stars: VortexStar[] = Array.from({ length: starCount }, (_, i) => {
      const r = Math.random() * maxR + 18;
      return {
        angle: Math.random() * Math.PI * 2,
        radius: r,
        maxRadius: maxR,
        speed: (0.002 + Math.random() * 0.0045) * (1 + (maxR - r) / maxR),
        size: i % 5 === 0 ? Math.random() * 2.8 + 1.6 : Math.random() * 1.6 + 0.6,
        hueType:
          i % 6 === 0 ? 'highlight' : i % 2 === 0 ? 'primary' : 'secondary',
        twinklePhase: Math.random() * Math.PI * 2,
      };
    });

    const getPalette = () => {
      if (theme === 'adrian') {
        return {
          primary: [170, 238, 68], // electric chartreuse
          secondary: [72, 214, 132], // emerald swirl
          highlight: [255, 208, 86], // amber horizon
          glow: 'rgba(164, 240, 68, 0.75)',
          core1: 'rgba(190, 245, 72, 0.22)',
          core2: 'rgba(20, 92, 48, 0.14)',
        };
      }
      if (theme === 'cosmic') {
        return {
          primary: [105, 216, 255],
          secondary: [245, 176, 65],
          highlight: [255, 255, 255],
          glow: 'rgba(105, 216, 255, 0.75)',
          core1: 'rgba(105, 216, 255, 0.18)',
          core2: 'rgba(245, 176, 65, 0.1)',
        };
      }
      // crimson Astrophage vortex (default)
      return {
        primary: [255, 58, 76], // crimson Astrophage
        secondary: [255, 148, 66], // ember gold
        highlight: [255, 232, 184], // hot core spark
        glow: 'rgba(255, 62, 82, 0.85)',
        core1: 'rgba(255, 48, 72, 0.25)',
        core2: 'rgba(245, 128, 42, 0.12)',
      };
    };

    const draw = (time: number) => {
      const palette = getPalette();
      const boosting = warpBoostRef.current;

      // Subtle motion trail for whirlpool streaks
      ctx.fillStyle = boosting
        ? 'rgba(3, 5, 11, 0.24)'
        : 'rgba(3, 5, 11, 0.34)';
      ctx.fillRect(0, 0, width, height);

      const cx =
        width * 0.5 +
        (pointerRef.current.active ? (pointerRef.current.x - width * 0.5) * 0.08 : 0);
      const cy =
        height * 0.48 +
        (pointerRef.current.active ? (pointerRef.current.y - height * 0.5) * 0.08 : 0);

      // Central atmospheric vortex glow
      const vortexGlow = ctx.createRadialGradient(cx, cy, 12, cx, cy, Math.max(width, height) * 0.48);
      vortexGlow.addColorStop(0, palette.core1);
      vortexGlow.addColorStop(0.45, palette.core2);
      vortexGlow.addColorStop(1, 'rgba(2, 4, 10, 0)');
      ctx.fillStyle = vortexGlow;
      ctx.fillRect(0, 0, width, height);

      const speedMul = boosting ? 5.2 : 1;
      const pullMul = boosting ? 3.8 : 0.45;

      for (const s of stars) {
        if (!reducedMotion) {
          s.angle += s.speed * speedMul * (1 + (s.maxRadius - s.radius) / (s.maxRadius * 1.4));
          s.radius -= pullMul * (1 + (s.maxRadius - s.radius) / s.maxRadius);
          if (s.radius < 14) {
            s.radius = s.maxRadius * (0.72 + Math.random() * 0.28);
            s.angle = Math.random() * Math.PI * 2;
          }
        }

        const prevAngle = s.angle - s.speed * (boosting ? 9 : 2.2);
        const prevR = s.radius + (boosting ? 18 : 2.5);

        let x = cx + Math.cos(s.angle) * s.radius;
        let y = cy + Math.sin(s.angle) * s.radius * 0.78;
        const px = cx + Math.cos(prevAngle) * prevR;
        const py = cy + Math.sin(prevAngle) * prevR * 0.78;

        // Touch / pointer gravitational swirl interaction
        if (pointerRef.current.active && !reducedMotion) {
          const dx = x - pointerRef.current.x;
          const dy = y - pointerRef.current.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 2) {
            const push = (1 - dist / 140) * 14;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
          }
        }

        const rgb = palette[s.hueType];
        const pulse = reducedMotion
          ? 0.85
          : 0.55 + 0.45 * Math.sin(time * 0.003 + s.twinklePhase);

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${0.55 * pulse})`;
        ctx.lineWidth = s.size * (boosting ? 1.35 : 0.9);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x, y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${0.9 * pulse})`;
        ctx.shadowBlur = s.size > 2 ? 12 : 5;
        ctx.shadowColor = palette.glow;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Expanding touch / click shockwaves inside vortex
      burstsRef.current = burstsRef.current.filter((b) => b.alpha > 0.03);
      for (const b of burstsRef.current) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${palette.primary[0]}, ${palette.primary[1]}, ${palette.primary[2]}, ${b.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        b.radius += 5.5;
        b.alpha *= 0.92;
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    if (reducedMotion) {
      draw(0);
    } else {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
};
