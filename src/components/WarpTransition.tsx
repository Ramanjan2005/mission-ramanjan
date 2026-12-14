import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { WormholeCanvas } from '../animations/WormholeCanvas';

interface WarpTransitionProps {
  active: boolean;
  label?: string;
}

/**
 * Pure wormhole transition overlay without intrusive text clutter.
 */
export const WarpTransition: React.FC<WarpTransitionProps> = ({ active }) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!active || !overlayRef.current) return;
    if (vid) {
      try {
        vid.currentTime = 1.5;
        vid.playbackRate = 2.4;
        const p = vid.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      } catch {
        // Ignore autoplay restrictions
      }
    }
    const tl = gsap.timeline();
    tl.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.16, ease: 'power2.out' }
    ).to(overlayRef.current, {
      opacity: 0,
      duration: 0.45,
      delay: 0.18,
      ease: 'power2.inOut',
    });
    return () => {
      tl.kill();
      vid?.pause();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden bg-[#080304]/90"
    >
      <div className="absolute inset-0">
        <WormholeCanvas diving={true} />
      </div>
      <video
        ref={videoRef}
        src={`${import.meta.env.BASE_URL}wormhole-entry.mp4`}
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-85"
      />
    </div>
  );
};
