import React, { useEffect, useRef } from 'react';

interface WormholeCanvasProps {
  reducedMotion?: boolean;
  diving?: boolean;
  subtle?: boolean;
  className?: string;
}

interface WarpStreak {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  speed: number;
  thickness: number;
  dotted: boolean;
  color: string;
}

interface TouchPulse {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * High-contrast, 60fps hyperspace star-streak tunnel (video-like warp effect).
 * Crisp white and infrared-red radial streaks project from a deep #080304 center,
 * reacting smoothly to pointer/touch steering and accelerating during Dive In.
 */
export const WormholeCanvas: React.FC<WormholeCanvasProps> = ({
  reducedMotion = false,
  diving = false,
  subtle = false,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const divingRef = useRef(diving);
  divingRef.current = diving;

  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const pulsesRef = useRef<TouchPulse[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: Math.max(0, Math.min(1, (clientX - rect.left) / (rect.width || 1))),
        y: Math.max(0, Math.min(1, (clientY - rect.top) / (rect.height || 1))),
        active: true,
      };
    };

    const onPointerMove = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      updatePointer(e.clientX, e.clientY);
      pulsesRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 8,
        alpha: 0.85,
      });
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const maxDepth = 1000;
    const count = subtle ? 160 : 340;

    const resetStar = (star: WarpStreak, randomZ = false) => {
      // Avoid spawning directly behind the center title until moving outward
      const angle = Math.random() * Math.PI * 2;
      const dist = 0.08 + Math.random() * 0.92;
      star.x = Math.cos(angle) * dist;
      star.y = Math.sin(angle) * dist;
      star.z = randomZ ? Math.random() * maxDepth + 40 : maxDepth;
      star.prevZ = star.z;
    };

    const stars: WarpStreak[] = Array.from({ length: count }, (_, i) => {
      const isCrimsonAccent = i % 7 === 0;
      const isWarmAccent = i % 11 === 0;
      const s: WarpStreak = {
        x: 0,
        y: 0,
        z: maxDepth,
        prevZ: maxDepth,
        speed: 5.5 + Math.random() * 7.5,
        thickness: 0.9 + Math.random() * 1.5,
        dotted: i % 5 === 0,
        color: isCrimsonAccent
          ? '#FF5148'
          : isWarmAccent
          ? '#FF8B70'
          : '#ffffff',
      };
      resetStar(s, true);
      return s;
    });

    let smoothVx = 0.5;
    let smoothVy = 0.5;
    let diveMul = 1;

    const render = () => {
      const isDiving = divingRef.current;
      diveMul = isDiving
        ? Math.min(diveMul + 0.35, 6.2)
        : Math.max(diveMul * 0.92, 1);

      // Pure Space Black (#080304) with clean fade for razor-sharp trails
      ctx.fillStyle = isDiving ? 'rgba(8, 3, 4, 0.25)' : 'rgba(8, 3, 4, 0.55)';
      ctx.fillRect(0, 0, width, height);

      const targetVx = pointerRef.current.active ? pointerRef.current.x : 0.5;
      const targetVy = pointerRef.current.active ? pointerRef.current.y : 0.5;
      smoothVx += (targetVx - smoothVx) * 0.05;
      smoothVy += (targetVy - smoothVy) * 0.05;

      const cx = width * (0.5 + (smoothVx - 0.5) * 0.14);
      const cy = height * (0.5 + (smoothVy - 0.5) * 0.14);
      const spread = Math.max(width, height) * 0.65;

      // Subtle deep-crimson outer edge atmosphere (#240609) while keeping center jet-black
      const vignette = ctx.createRadialGradient(
        cx,
        cy,
        Math.min(width, height) * 0.12,
        cx,
        cy,
        Math.max(width, height) * 0.85
      );
      vignette.addColorStop(0, 'rgba(8, 3, 4, 0)');
      vignette.addColorStop(0.75, 'rgba(36, 6, 9, 0.18)');
      vignette.addColorStop(1, 'rgba(87, 11, 18, 0.24)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      for (const s of stars) {
        s.prevZ = s.z;
        if (!reducedMotion) {
          s.z -= s.speed * (subtle ? 0.38 : 1) * diveMul;
          if (s.z <= 8) {
            resetStar(s, false);
          }
        }

        const scaleNow = spread / s.z;
        const tailDepth = s.prevZ + (isDiving ? 110 : subtle ? 28 : 58);
        const scalePrev = spread / tailDepth;

        const x = cx + s.x * scaleNow;
        const y = cy + s.y * scaleNow;
        const px = cx + s.x * scalePrev;
        const py = cy + s.y * scalePrev;

        // Keep dead-center clean behind title lockup
        const distFromCenter = Math.hypot(x - cx, y - cy);
        if (distFromCenter < (subtle ? 30 : 65) && !isDiving) continue;
        if (x < -100 || x > width + 100 || y < -100 || y > height + 100) continue;

        const proximity = Math.min(1, (maxDepth - s.z) / 520);
        const alpha = proximity * (subtle ? 0.55 : 0.95);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = Math.max(0.7, s.thickness * (0.5 + proximity * 0.9));

        if (s.dotted) {
          ctx.setLineDash([2.5, 4.5]);
        }

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.restore();
      }

      // Touch shockwaves
      pulsesRef.current = pulsesRef.current.filter((p) => p.alpha > 0.03);
      for (const p of pulsesRef.current) {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = '#FF5148';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        p.radius += 6;
        p.alpha *= 0.91;
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    if (reducedMotion) {
      render();
    } else {
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('touchmove', onTouchMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, subtle]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
};
