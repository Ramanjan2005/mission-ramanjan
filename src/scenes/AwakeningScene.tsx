import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Volume2 } from 'lucide-react';
import { WormholeCanvas } from '../animations/WormholeCanvas';
import { crewProfile } from '../data/profile';

interface AwakeningSceneProps {
  onEnterMission: (withAudio: boolean) => void;
  reducedMotion: boolean;
}

export const AwakeningScene: React.FC<AwakeningSceneProps> = ({
  onEnterMission,
  reducedMotion,
}) => {
  const [diving, setDiving] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (contentRef.current && !reducedMotion) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.75, ease: 'power3.out' }
      );
    }
  }, [reducedMotion]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (reducedMotion) {
      vid.pause();
      return;
    }
    vid.playbackRate = diving ? 2.6 : 1.0;
    return () => {
      vid.pause();
    };
  }, [diving, reducedMotion]);

  const handleDiveIn = (withAudio: boolean) => {
    if (reducedMotion) {
      onEnterMission(withAudio);
      return;
    }
    setDiving(true);
    if (videoRef.current) {
      try {
        videoRef.current.playbackRate = 2.6;
        if (withAudio) {
          videoRef.current.muted = false;
          videoRef.current.volume = 0.55;
        }
      } catch {
        // Ignore playback rate/unmute errors on restricted browsers
      }
    }
    window.setTimeout(() => {
      onEnterMission(withAudio);
    }, 1050);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#080304] px-5 py-10">
      <div className="absolute inset-0 z-0">
        <WormholeCanvas reducedMotion={reducedMotion} diving={diving} />
      </div>

      {!reducedMotion && (
        <video
          ref={videoRef}
          src={`${import.meta.env.BASE_URL}wormhole-entry.mp4`}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          className={`pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover transition-all duration-700 ${
            videoReady ? 'opacity-95' : 'opacity-0'
          } ${diving ? 'scale-125 brightness-125' : 'scale-[1.08]'}`}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_center,rgba(8,3,4,0.35)_0%,rgba(8,3,4,0.45)_52%,rgba(36,6,9,0.78)_82%,#080304_100%)]"
      />

      <div className="absolute right-5 top-5 z-20">
        <button
          onClick={() => onEnterMission(false)}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e0c3c5] transition hover:text-[#FF8B70]"
        >
          Skip →
        </button>
      </div>

      <div
        ref={contentRef}
        className="relative z-10 flex max-w-xl flex-col items-center text-center"
      >
        {diving ? (
          <div className="py-12">
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-[#FF8B70]">
              Entering...
            </p>
          </div>
        ) : (
          <>
            <h1 className="font-display text-6xl font-extrabold uppercase leading-[0.88] tracking-tight text-[#FF5148] drop-shadow-[0_0_28px_rgba(8,3,4,0.95)] sm:text-8xl">
              MISSION
              <br />
              RAMANJAN
            </h1>

            <p className="mt-4 text-sm text-[#f0dadc] drop-shadow-[0_2px_10px_rgba(8,3,4,0.9)] sm:text-base">
              {crewProfile.name} · {crewProfile.tagline}
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <button
                onClick={() => handleDiveIn(true)}
                className="btn-primary rounded-full px-8 py-3.5 text-sm font-semibold"
              >
                <span>Dive In</span>
                <Volume2 className="h-4 w-4 text-[#FF8B70]" />
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => handleDiveIn(false)}
                className="btn-secondary rounded-full px-6 py-3.5 text-sm"
              >
                Enter Silently
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
