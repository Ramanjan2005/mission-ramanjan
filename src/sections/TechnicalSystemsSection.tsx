import React, { useState } from 'react';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layout,
  Terminal,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { ShipSystem, SkillModule, shipSystems } from '../data/skills';

interface TechnicalSystemsSectionProps {
  onPlayBlip: (freq?: number) => void;
}

const systemIcons: Record<string, React.ReactNode> = {
  'core-engineering': <Code2 className="h-5 w-5" />,
  computational: <Terminal className="h-5 w-5" />,
  'interface-nav': <Layout className="h-5 w-5" />,
  intelligence: <BrainCircuit className="h-5 w-5" />,
  'data-storage': <Database className="h-5 w-5" />,
  'cloud-deploy': <Cloud className="h-5 w-5" />,
};

export const TechnicalSystemsSection: React.FC<
  TechnicalSystemsSectionProps
> = ({ onPlayBlip }) => {
  const [activeSystem, setActiveSystem] = useState<ShipSystem>(shipSystems[0]);
  const [activeModule, setActiveModule] = useState<SkillModule>(
    shipSystems[0].modules[0]
  );

  const handleSelectSystem = (sys: ShipSystem) => {
    onPlayBlip(580);
    setActiveSystem(sys);
    setActiveModule(sys.modules[0]);
  };

  const handleSelectModule = (mod: SkillModule) => {
    onPlayBlip(720);
    setActiveModule(mod);
  };

  return (
    <section
      id="systems"
      className="paper-sheet rounded-2xl p-6 sm:p-10 lg:p-12"
    >
      <div className="relative z-10">
        <SectionHeader
          sceneNumber="02"
          eyebrow="Technical Systems"
          title="Skills & Architecture"
          subtitle="Select any system group or technology badge to inspect how it powers Ramanjan's projects."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {shipSystems.map((sys) => {
              const isSelected = activeSystem.id === sys.id;
              return (
                <button
                  key={sys.id}
                  onClick={() => handleSelectSystem(sys)}
                  className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[#D62935] bg-white shadow-[0_10px_28px_rgba(148,21,34,0.16)]'
                      : 'border-[#941522]/20 bg-white/65 hover:border-[#D62935]/50 hover:bg-white/90'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#941522]/25 bg-[#F6EFE8] text-[#941522]">
                        {systemIcons[sys.id] ?? <Cpu className="h-5 w-5" />}
                      </span>
                      <span className="font-mono text-[10px] text-[#941522]">
                        {sys.modules.length} tools
                      </span>
                    </div>

                    <h3 className="font-editorial mt-4 text-xl font-semibold text-[#1C080B]">
                      {sys.systemName}
                    </h3>
                    <p className="mt-1 text-xs text-[#572b30]">{sys.domain}</p>
                  </div>

                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#e6d7cb]">
                    <div
                      className="h-full bg-gradient-to-r from-[#941522] via-[#D62935] to-[#FF5148]"
                      style={{ width: `${sys.powerLevel}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="paper-subcard flex flex-col justify-between rounded-xl p-6 lg:col-span-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#941522]">
                Selected System
              </div>
              <h3 className="font-editorial mt-1 text-3xl font-semibold text-[#1C080B]">
                {activeSystem.systemName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#38181c]">
                {activeSystem.summary}
              </p>

              <div className="mt-5">
                <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#8a4c52]">
                  Inspect Skill
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeSystem.modules.map((mod) => {
                    const selected = activeModule.name === mod.name;
                    return (
                      <button
                        key={mod.name}
                        onClick={() => handleSelectModule(mod)}
                        className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                          selected
                            ? 'border-[#941522] bg-[#941522] text-white'
                            : 'border-[#941522]/25 bg-white text-[#240609] hover:border-[#D62935]'
                        }`}
                      >
                        {mod.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-[#941522]/20 bg-white/90 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-2xl font-semibold text-[#1C080B]">
                    {activeModule.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase text-[#941522]">
                    {activeModule.role}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#3d1e22]">
                  {activeModule.detail}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#941522]/15 pt-2.5">
                  <span className="font-mono text-[9px] uppercase text-[#8a4c52]">
                    Used in:
                  </span>
                  {activeModule.usedIn.map((mission) => (
                    <span
                      key={mission}
                      className="rounded border border-[#941522]/25 bg-[#F6EFE8] px-2 py-0.5 text-[10px] font-medium text-[#570B12]"
                    >
                      {mission}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
