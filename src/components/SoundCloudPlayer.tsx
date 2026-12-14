import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Music2, Pause, Play } from 'lucide-react';

export const SOUNDCLOUD_TRACK_URL =
  'https://soundcloud.com/evgeniya-molokova-706230791/project-hail-mary-ambient';

interface SoundCloudPlayerProps {
  enabled: boolean;
  onToggleEnabled: () => void;
}

/**
 * Integrates the user's Project Hail Mary Ambient SoundCloud track via the official
 * SoundCloud Widget iframe and postMessage playback controls, with a sleek archival
 * paper mini-player dock and direct fallback link.
 */
export const SoundCloudPlayer: React.FC<SoundCloudPlayerProps> = ({
  enabled,
  onToggleEnabled,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const widgetSrc = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    SOUNDCLOUD_TRACK_URL
  )}&color=%23D62935&auto_play=${
    enabled ? 'true' : 'false'
  }&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;

  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win || !iframeLoaded) return;
    try {
      win.postMessage(
        JSON.stringify({ method: enabled ? 'play' : 'pause' }),
        'https://w.soundcloud.com'
      );
      if (enabled) {
        win.postMessage(
          JSON.stringify({ method: 'setVolume', value: 65 }),
          'https://w.soundcloud.com'
        );
      }
    } catch {
      // Ignore postMessage restriction if widget isn't ready
    }
  }, [enabled, iframeLoaded]);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-5 sm:right-5">
      {expanded && (
        <div className="paper-sheet w-[min(330px,calc(100vw-32px))] rounded-lg p-3">
          <div className="mb-2 flex items-center justify-between border-b border-[#941522]/15 pb-2">
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#941522]">
                Mission Soundtrack
              </div>
              <div className="text-xs font-semibold text-[#1C080B]">
                Project Hail Mary Ambient
              </div>
            </div>
            <a
              href={SOUNDCLOUD_TRACK_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[10px] text-[#941522] hover:underline"
            >
              <span>SoundCloud</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <iframe
            ref={iframeRef}
            title="Project Hail Mary Ambient — SoundCloud Player"
            width="100%"
            height="120"
            allow="autoplay"
            onLoad={() => setIframeLoaded(true)}
            src={widgetSrc}
            className="rounded border border-[#941522]/20 bg-[#080304]"
          />
        </div>
      )}

      {/* Keep SoundCloud iframe mounted silently even when collapsed so audio persists */}
      {!expanded && (
        <iframe
          ref={iframeRef}
          title="Project Hail Mary Ambient — SoundCloud Audio"
          width="1"
          height="1"
          allow="autoplay"
          onLoad={() => setIframeLoaded(true)}
          src={widgetSrc}
          className="pointer-events-none absolute -bottom-10 h-px w-px opacity-0"
        />
      )}

      <div className="flex items-center gap-1 rounded-full border border-[#941522]/45 bg-[#F6EFE8]/95 p-1 shadow-[0_12px_30px_rgba(8,3,4,0.45)] backdrop-blur-md">
        <button
          onClick={onToggleEnabled}
          aria-label={enabled ? 'Pause soundtrack' : 'Play soundtrack'}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
            enabled
              ? 'bg-[#D62935] text-white'
              : 'bg-[#240609]/10 text-[#1C080B] hover:bg-[#941522]/15'
          }`}
        >
          {enabled ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5" />
          )}
          <span className="hidden sm:inline">
            {enabled ? 'Music Playing' : 'Play Music'}
          </span>
          <Music2 className="h-3.5 w-3.5 sm:hidden" />
        </button>

        <button
          onClick={() => setExpanded((prev) => !prev)}
          aria-label={
            expanded ? 'Hide SoundCloud player' : 'Show SoundCloud player'
          }
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#4d2025] transition hover:bg-[#941522]/15"
        >
          {expanded ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronUp className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
};
