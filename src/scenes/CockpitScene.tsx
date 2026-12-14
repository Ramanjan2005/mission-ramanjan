import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  MessageSquare,
  Orbit,
} from 'lucide-react';
import rockyCutout from '../assets/rocky-transparent.png';
import { Rocky3DObject } from '../components/Rocky3DObject';
import { crewProfile } from '../data/profile';

interface CockpitSceneProps {
  onNavigate: (sectionId: string) => void;
  onOpenRocky: () => void;
  use3D?: boolean;
  reducedMotion?: boolean;
}

export const CockpitScene: React.FC<CockpitSceneProps> = ({
  onNavigate,
  onOpenRocky,
  use3D = true,
  reducedMotion = false,
}) => {
  const [rockyWave, setRockyWave] = useState(false);

  const handleRockyClick = () => {
    setRockyWave(true);
    window.setTimeout(() => setRockyWave(false), 900);
    onOpenRocky();
  };

  return (
    <section
      id="cockpit"
      className="relative flex min-h-[calc(100vh-70px)] items-center py-12 sm:py-14"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#FF8B70] drop-shadow">
              {crewProfile.headline}
            </p>

            <h1 className="font-display text-6xl font-bold uppercase leading-[0.9] tracking-wide text-white drop-shadow-[0_6px_28px_rgba(8,3,4,0.85)] sm:text-7xl lg:text-8xl">
              RAMANJAN <span className="text-[#FF5148]">VEERI</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#f5e3e4] drop-shadow-[0_2px_12px_rgba(8,3,4,0.9)] sm:text-lg">
              Building full-stack web applications, applied AI/ML systems, and
              student engineering communities at KL University.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('planetary-projects')}
                className="btn-primary"
              >
                <Orbit className="h-4 w-4" />
                <span>Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={`${import.meta.env.BASE_URL}Ramanjan_Veeri_Resume.pdf`}
                download
                className="btn-secondary"
              >
                <Download className="h-4 w-4 text-[#FF8B70]" />
                <span>Resume</span>
              </a>

              <button
                onClick={handleRockyClick}
                className="btn-secondary border-[#FF8B70]/45 text-[#FF8B70]"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Ask Rocky</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="paper-sheet rounded-2xl p-6 sm:p-7">
              <div className="relative z-10">
                <div className="mb-3 flex items-center justify-between border-b border-[#941522]/20 pb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#941522]">
                    Profile Overview
                  </span>
                  <span className="rounded-full border border-[#941522]/30 bg-white/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#570B12]">
                    {crewProfile.crewId}
                  </span>
                </div>

                <div className="mb-4 overflow-hidden rounded-xl border border-[#941522]/20 bg-gradient-to-b from-[#240609]/95 to-[#080304]">
                  {use3D ? (
                    <Rocky3DObject
                      excited={rockyWave}
                      reducedMotion={reducedMotion}
                      onPoke={handleRockyClick}
                      className="h-44 w-full"
                    />
                  ) : (
                    <div className="flex h-44 items-center justify-center p-3">
                      <img
                        src={rockyCutout}
                        alt="Rocky Companion"
                        className="h-full w-auto object-contain"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between border-t border-[#941522]/30 bg-[#080304]/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-[#FF8B70]">
                    <span>Rocky · Drag to rotate</span>
                    <button
                      onClick={handleRockyClick}
                      className="text-white underline-offset-2 hover:underline"
                    >
                      Ask →
                    </button>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <div className="font-editorial text-lg font-semibold text-[#1C080B]">
                      {crewProfile.education.degree}
                    </div>
                    <div className="text-xs text-[#542a2f]">
                      {crewProfile.education.institution}, Vijayawada · KL-FOCUS Vice President
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => onNavigate('crew-profile')}
                      className="paper-subcard rounded-md px-3 py-2 text-left text-xs font-medium text-[#240609] transition hover:border-[#D62935] hover:bg-white"
                    >
                      About →
                    </button>
                    <button
                      onClick={() => onNavigate('systems')}
                      className="paper-subcard rounded-md px-3 py-2 text-left text-xs font-medium text-[#240609] transition hover:border-[#D62935] hover:bg-white"
                    >
                      Skills →
                    </button>
                    <button
                      onClick={() => onNavigate('archives')}
                      className="paper-subcard rounded-md px-3 py-2 text-left text-xs font-medium text-[#240609] transition hover:border-[#D62935] hover:bg-white"
                    >
                      Experience →
                    </button>
                    <button
                      onClick={() => onNavigate('contact')}
                      className="paper-subcard rounded-md px-3 py-2 text-left text-xs font-medium text-[#240609] transition hover:border-[#D62935] hover:bg-white"
                    >
                      Contact →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
