import React, { useState } from 'react';
import { Menu, Orbit, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { crewProfile } from '../data/profile';

export interface NavItem {
  id: string;
  label: string;
}

export const missionNavItems: NavItem[] = [
  { id: 'cockpit', label: 'Overview' },
  { id: 'crew-profile', label: 'About' },
  { id: 'systems', label: 'Skills' },
  { id: 'planetary-projects', label: 'Projects' },
  { id: 'archives', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

interface TopNavProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  lowPowerMode: boolean;
  onToggleLowPower: () => void;
  onReplayIntro: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeSection,
  onNavigate,
  soundEnabled,
  onToggleSound,
  lowPowerMode,
  onToggleLowPower,
  onReplayIntro,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#941522]/30 bg-[#080304]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => handleNavClick('cockpit')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="Return to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FF5148]/50 bg-[#240609] text-[#FF8B70] transition-transform duration-300 group-hover:rotate-45">
            <Orbit className="h-4 w-4" />
          </span>
          <div>
            <div className="font-display text-lg font-bold tracking-wider text-white leading-none">
              {crewProfile.missionName}
            </div>
            <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#e0b8bb]">
              {crewProfile.name}
            </div>
          </div>
        </button>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary navigation"
        >
          {missionNavItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-[#F6EFE8] text-[#1C080B] shadow-sm'
                    : 'text-[#e8d1d3] hover:bg-[#240609]/80 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleLowPower}
            title={lowPowerMode ? 'Switch to 3D Mode' : 'Switch to Eco 2D Mode'}
            className={`hidden items-center gap-1 rounded-md border px-2.5 py-1.5 font-mono text-[10px] transition sm:inline-flex ${
              lowPowerMode
                ? 'border-[#FF8B70]/60 bg-[#570B12]/70 text-[#FF8B70]'
                : 'border-[#941522]/45 bg-[#240609]/70 text-[#e0c3c5] hover:border-[#FF5148] hover:text-white'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>{lowPowerMode ? '2D' : '3D'}</span>
          </button>

          <button
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Pause soundtrack' : 'Play soundtrack'}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[10px] transition ${
              soundEnabled
                ? 'border-[#FF5148]/70 bg-[#D62935] text-white'
                : 'border-[#941522]/45 bg-[#240609]/70 text-[#e0c3c5] hover:border-[#FF5148] hover:text-white'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? 'Audio On' : 'Audio'}
            </span>
          </button>

          <button
            onClick={onReplayIntro}
            className="hidden rounded-md border border-[#941522]/45 px-2.5 py-1.5 font-mono text-[10px] text-[#e0c3c5] transition hover:border-[#FF5148] hover:text-white sm:inline-flex"
            title="Replay Wormhole Dive"
          >
            Wormhole
          </button>

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-[#941522]/50 p-2 text-[#FF8B70] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#941522]/30 bg-[#080304]/95 px-4 py-4 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {missionNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`rounded-md border px-3 py-2 text-left text-xs font-medium ${
                  activeSection === item.id
                    ? 'border-[#F6EFE8] bg-[#F6EFE8] text-[#1C080B]'
                    : 'border-[#941522]/30 bg-[#240609]/60 text-[#e8d1d3]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2 border-t border-[#941522]/25 pt-3">
            <button
              onClick={onToggleLowPower}
              className="rounded-md border border-[#941522]/40 px-3 py-1.5 font-mono text-[10px] text-[#e0c3c5]"
            >
              Mode: {lowPowerMode ? '2D Eco' : '3D'}
            </button>
            <button
              onClick={() => {
                setMenuOpen(false);
                onReplayIntro();
              }}
              className="rounded-md border border-[#941522]/40 px-3 py-1.5 font-mono text-[10px] text-[#e0c3c5]"
            >
              Replay Wormhole
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
