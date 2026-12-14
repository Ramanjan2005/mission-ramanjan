import React, { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  color: string;
}

interface TrailDot {
  x: number;
  y: number;
  alpha: number;
  size: number;
}

/**
 * Interactive touch, drag, and click Astrophage infrared glow effects across the entire app.
 */
export const TouchRippleLayer: React.FC<{ reducedMotion?: boolean }> = ({
  reducedMotion = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const ripples: Ripple[] = [];
    const sparks: Spark[] = [];
    const trails: TrailDot[] = [];
    let pointerGlow = { x: -200, y: -200, active: false };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawnBurst = (x: number, y: number) => {
      ripples.push({ x, y, radius: 4, alpha: 0.85, color: '#FF5148' });
      ripples.push({ x, y, radius: 12, alpha: 0.45, color: '#FF8B70' });

      for (let i = 0; i < 11; i++) {
        const angle = (Math.PI * 2 * i) / 11 + Math.random() * 0.4;
        const speed = 1.5 + Math.random() * 2.6;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          size: 1.3 + Math.random() * 1.5,
          color: i % 2 === 0 ? '#D62935' : '#FF8B70',
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerGlow = { x: e.clientX, y: e.clientY, active: true };
      trails.push({
        x: e.clientX,
        y: e.clientY,
        alpha: 0.45,
        size: 2.2,
      });
      if (trails.length > 26) trails.shift();
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      pointerGlow = { x: t.clientX, y: t.clientY, active: true };
      trails.push({ x: t.clientX, y: t.clientY, alpha: 0.65, size: 3.0 });
      if (trails.length > 26) trails.shift();
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointerGlow.active) {
        const g = ctx.createRadialGradient(
          pointerGlow.x,
          pointerGlow.y,
          0,
          pointerGlow.x,
          pointerGlow.y,
          135
        );
        g.addColorStop(0, 'rgba(255, 81, 72, 0.11)');
        g.addColorStop(0.45, 'rgba(148, 21, 34, 0.06)');
        g.addColorStop(1, 'rgba(8, 3, 4, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pointerGlow.x, pointerGlow.y, 135, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = trails.length - 1; i >= 0; i--) {
        const t = trails[i];
        ctx.save();
        ctx.globalAlpha = t.alpha;
        ctx.fillStyle = '#FF8B70';
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        t.alpha *= 0.89;
        t.size *= 0.96;
        if (t.alpha < 0.03) trails.splice(i, 1);
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        ctx.save();
        ctx.globalAlpha = r.alpha;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        r.radius += 3.4;
        r.alpha *= 0.91;
        if (r.alpha < 0.03) ripples.splice(i, 1);
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.alpha *= 0.9;
        if (s.alpha < 0.04) sparks.splice(i, 1);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('touchmove', onTouchMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
};
