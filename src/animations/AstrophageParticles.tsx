import React, { useEffect, useRef } from 'react';

interface AstrophageParticlesProps {
  reducedMotion?: boolean;
  density?: number;
  showPetrovaLine?: boolean;
  interactive?: boolean;
  className?: string;
}

/**
 * Project Hail Mary-inspired Astrophage particle swarm & Petrova emission line overlay.
 * Renders glowing amber Astrophage energy specks, cyan deep-space stars, and an optional
 * golden Petrova arc across the cosmos.
 */
export const AstrophageParticles: React.FC<AstrophageParticlesProps> = ({
  reducedMotion = false,
  density = 64,
  showPetrovaLine = true,
  interactive = true,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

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
      if (!interactive || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('resize', handleResize);
    if (interactive) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerleave', handlePointerLeave);
    }

    const particles = Array.from({ length: density }, (_, idx) => {
      const isAstrophage = idx % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isAstrophage ? 0.48 : 0.16),
        vy: (Math.random() - 0.5) * (isAstrophage ? 0.42 : 0.16),
        r: isAstrophage ? Math.random() * 2.3 + 1.3 : Math.random() * 1.2 + 0.45,
        alpha: Math.random() * 0.65 + 0.28,
        isAstrophage,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle golden Petrova Line arc (inspired by Project Hail Mary)
      if (showPetrovaLine) {
        const grad = ctx.createLinearGradient(0, height * 0.68, width, height * 0.18);
        grad.addColorStop(0, 'rgba(245, 176, 65, 0)');
        grad.addColorStop(0.35, 'rgba(245, 176, 65, 0.22)');
        grad.addColorStop(0.65, 'rgba(255, 213, 132, 0.35)');
        grad.addColorStop(1, 'rgba(105, 216, 255, 0)');

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-40, height * 0.72);
        ctx.quadraticCurveTo(
          width * 0.52,
          height * 0.25,
          width + 40,
          height * 0.14
        );
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.shadowBlur = 18;
        ctx.shadowColor = 'rgba(245, 176, 65, 0.45)';
        ctx.stroke();
        ctx.restore();
      }

      const ptr = pointerRef.current;

      for (const p of particles) {
        if (!reducedMotion) {
          if (interactive && ptr.active && p.isAstrophage) {
            const dx = p.x - ptr.x;
            const dy = p.y - ptr.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 4 && distSq < 14000) {
              const force = (1 - Math.sqrt(distSq) / 118) * 0.45;
              p.x += (dx / Math.sqrt(distSq)) * force;
              p.y += (dy / Math.sqrt(distSq)) * force;
            }
          }

          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }

        const pulse = reducedMotion
          ? 1
          : 0.68 + 0.32 * Math.sin(time * 0.0024 + p.phase);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

        if (p.isAstrophage) {
          ctx.fillStyle = `rgba(255, 198, 92, ${p.alpha * pulse})`;
          ctx.shadowBlur = 14;
          ctx.shadowColor = 'rgba(245, 176, 65, 0.85)';
        } else {
          ctx.fillStyle = `rgba(159, 229, 255, ${p.alpha * pulse * 0.78})`;
          ctx.shadowBlur = 5;
          ctx.shadowColor = 'rgba(105, 216, 255, 0.4)';
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (reducedMotion) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerleave', handlePointerLeave);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [density, interactive, reducedMotion, showPetrovaLine]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
};
