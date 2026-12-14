import React, { useEffect, useRef, useState } from 'react';
import { TouchRippleLayer } from './animations/TouchRippleLayer';
import { TopNav } from './components/TopNav';
import { RockyCompanion } from './components/RockyCompanion';
import { SoundCloudPlayer } from './components/SoundCloudPlayer';
import { WarpTransition } from './components/WarpTransition';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSpaceAudio } from './hooks/useSpaceAudio';
import { useWebGLSupport } from './hooks/useWebGLSupport';
import { AwakeningScene } from './scenes/AwakeningScene';
import { CockpitScene } from './scenes/CockpitScene';
import { PlanetaryExplorationScene } from './scenes/PlanetaryExplorationScene';
import { CrewProfileSection } from './sections/CrewProfileSection';
import { TechnicalSystemsSection } from './sections/TechnicalSystemsSection';
import { MissionArchivesSection } from './sections/MissionArchivesSection';
import { FinalTransmissionSection } from './sections/FinalTransmissionSection';

export function App() {
  const { reducedMotion, manualLowPower, setManualLowPower } =
    useReducedMotion();
  const webglSupported = useWebGLSupport();
  const {
    soundEnabled,
    toggleSound,
    enableSound,
    playBlip,
    playRockyChord,
    playWarpChime,
  } = useSpaceAudio();

  const [awakened, setAwakened] = useState(false);
  const [activeSection, setActiveSection] = useState('cockpit');
  const [rockyOpen, setRockyOpen] = useState(false);
  const [warpState, setWarpState] = useState<{ active: boolean; label: string }>({
    active: false,
    label: 'WARPING',
  });
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  const use3D = webglSupported && !manualLowPower;

  useEffect(() => {
    if (!awakened) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [awakened]);

  useEffect(() => {
    const vid = bgVideoRef.current;
    if (!vid) return;
    if (reducedMotion) {
      vid.pause();
    } else if (awakened) {
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    return () => {
      vid.pause();
    };
  }, [awakened, reducedMotion]);

  const triggerWarp = (label: string) => {
    if (reducedMotion) return;
    setWarpState({ active: true, label });
    window.setTimeout(() => {
      setWarpState((prev) => ({ ...prev, active: false }));
    }, 650);
  };

  const handleEnterMission = (withAudio: boolean) => {
    if (withAudio) {
      enableSound();
      playWarpChime();
    }
    triggerWarp('ENTERING MISSION');
    setAwakened(true);
    setActiveSection('cockpit');
  };

  const handleNavigate = (sectionId: string) => {
    playWarpChime();
    triggerWarp('WARPING');
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  if (!awakened) {
    return (
      <>
        <TouchRippleLayer reducedMotion={reducedMotion} />
        <AwakeningScene
          onEnterMission={handleEnterMission}
          reducedMotion={reducedMotion}
        />
      </>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#080304] pb-24 text-[#f5ecec]">
      {/* Fixed Main Page Ambient Crimson Background Video */}
      {!reducedMotion && (
        <video
          ref={bgVideoRef}
          src={`${import.meta.env.BASE_URL}main-bg.mp4`}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="pointer-events-none fixed inset-0 z-0 h-full w-full scale-[1.05] object-cover opacity-80"
        />
      )}

      {/* Subtle Crimson Atmospheric Scrim for crisp paper-over-space contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_top,rgba(36,6,9,0.35)_0%,rgba(8,3,4,0.65)_75%,rgba(8,3,4,0.88)_100%)]"
      />

      <TouchRippleLayer reducedMotion={reducedMotion} />
      <WarpTransition active={warpState.active} label={warpState.label} />

      <TopNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        lowPowerMode={!use3D}
        onToggleLowPower={() => {
          playBlip(620);
          setManualLowPower((prev) => !prev);
        }}
        onReplayIntro={() => {
          playBlip(480);
          setAwakened(false);
        }}
      />

      <main className="relative z-10">
        <CockpitScene
          onNavigate={handleNavigate}
          onOpenRocky={() => {
            playRockyChord();
            setRockyOpen(true);
          }}
          use3D={use3D}
          reducedMotion={reducedMotion}
        />

        <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:space-y-16 sm:px-6 lg:px-8">
          <CrewProfileSection />

          <TechnicalSystemsSection onPlayBlip={playBlip} />

          <PlanetaryExplorationScene
            use3D={use3D}
            reducedMotion={reducedMotion}
            onNavigate={handleNavigate}
            onPlayBlip={playBlip}
          />

          <MissionArchivesSection onPlayBlip={playBlip} />

          <FinalTransmissionSection onPlayBlip={playBlip} />
        </div>
      </main>

      <RockyCompanion
        open={rockyOpen}
        onToggle={() => setRockyOpen((prev) => !prev)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onPlayChord={playRockyChord}
        reducedMotion={reducedMotion}
        use3D={use3D}
      />

      <SoundCloudPlayer
        enabled={soundEnabled}
        onToggleEnabled={toggleSound}
      />
    </div>
  );
}

export default App;
