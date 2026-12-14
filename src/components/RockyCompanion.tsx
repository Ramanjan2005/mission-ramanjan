import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageSquare, Music, Send, X } from 'lucide-react';
import rockyCutout from '../assets/rocky-transparent.png';
import {
  getRockyReply,
  rockyContextualMessages,
  rockyQuickPrompts,
} from '../data/rockyDialogue';
import { Rocky3DObject } from './Rocky3DObject';

interface ChatMessage {
  id: string;
  sender: 'rocky' | 'user';
  text: string;
  actionSection?: string;
  actionLabel?: string;
}

interface RockyCompanionProps {
  open: boolean;
  onToggle: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onPlayChord: () => void;
  reducedMotion: boolean;
  use3D?: boolean;
}

export const RockyCompanion: React.FC<RockyCompanionProps> = ({
  open,
  onToggle,
  activeSection,
  onNavigate,
  onPlayChord,
  reducedMotion,
  use3D = true,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'rocky',
      text:
        rockyContextualMessages[activeSection] ?? rockyContextualMessages.cockpit,
    },
  ]);
  const [input, setInput] = useState('');
  const [excited, setExcited] = useState(false);
  const lastSectionRef = useRef<string>(activeSection);
  const feedEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (lastSectionRef.current === activeSection) return;
    lastSectionRef.current = activeSection;
    const contextMsg = rockyContextualMessages[activeSection];
    if (contextMsg) {
      setMessages((prev) => [
        ...prev.slice(-8),
        {
          id: `ctx-${activeSection}-${Date.now()}`,
          sender: 'rocky',
          text: contextMsg,
        },
      ]);
    }
  }, [activeSection]);

  useEffect(() => {
    if (open && feedEndRef.current) {
      feedEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const triggerSpeakAnimation = () => {
    onPlayChord();
    if (reducedMotion) return;
    setExcited(true);
    window.setTimeout(() => setExcited(false), 900);
  };

  const appendAssistantTurn = (
    userText: string,
    replyText: string,
    actionSection?: string,
    actionLabel?: string
  ) => {
    const now = Date.now();
    setMessages((prev) => [
      ...prev.slice(-8),
      { id: `u-${now}`, sender: 'user', text: userText },
      {
        id: `r-${now + 1}`,
        sender: 'rocky',
        text: replyText,
        actionSection,
        actionLabel,
      },
    ]);
    triggerSpeakAnimation();
  };

  const handlePromptClick = (promptId: string) => {
    const found = rockyQuickPrompts.find((p) => p.id === promptId);
    if (!found) return;
    appendAssistantTurn(
      found.label,
      found.reply,
      found.actionSection,
      found.actionLabel
    );
  };

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const reply = getRockyReply(trimmed);
    setInput('');
    appendAssistantTurn(
      trimmed,
      reply.text,
      reply.actionSection,
      reply.actionLabel
    );
  };

  return (
    <>
      <button
        onClick={() => {
          if (!open) triggerSpeakAnimation();
          onToggle();
        }}
        aria-label={open ? 'Close Rocky assistant' : 'Open Rocky assistant'}
        className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full border border-[#941522]/45 bg-[#F6EFE8]/95 px-2.5 py-1.5 text-left shadow-[0_12px_30px_rgba(8,3,4,0.45)] backdrop-blur-md transition hover:border-[#D62935] sm:bottom-5 sm:left-5"
      >
        <img
          src={rockyCutout}
          alt=""
          aria-hidden="true"
          className="h-9 w-9 object-contain drop-shadow"
        />
        <div className="pr-1.5">
          <div className="flex items-center gap-1 text-xs font-semibold text-[#1C080B]">
            <MessageSquare className="h-3.5 w-3.5 text-[#D62935]" />
            <span>Rocky</span>
          </div>
          <div className="font-mono text-[9px] text-[#784348]">
            {open ? 'Close' : 'Assistant'}
          </div>
        </div>
      </button>

      {open && (
        <aside
          aria-label="Rocky Assistant"
          className="paper-sheet fixed bottom-20 left-4 z-40 flex max-h-[78vh] w-[min(390px,calc(100vw-32px))] flex-col rounded-2xl p-4 sm:bottom-24 sm:left-5 sm:p-5"
        >
          <div className="relative z-10 flex flex-1 flex-col overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-[#941522]/20 pb-2.5">
              <div>
                <div className="font-editorial text-xl font-semibold text-[#1C080B]">
                  Rocky
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#941522]">
                  Portfolio Assistant
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={triggerSpeakAnimation}
                  className="rounded border border-[#941522]/30 bg-white/80 p-1.5 text-[#941522] hover:border-[#D62935]"
                  title="Play chord"
                >
                  <Music className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={onToggle}
                  aria-label="Minimize Rocky assistant"
                  className="p-1 text-[#570B12] hover:text-[#1C080B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-2.5 overflow-hidden rounded-xl border border-[#941522]/25 bg-gradient-to-b from-[#240609] to-[#080304]">
              {use3D ? (
                <Rocky3DObject
                  excited={excited}
                  reducedMotion={reducedMotion}
                  onPoke={triggerSpeakAnimation}
                  className="h-36 w-full"
                />
              ) : (
                <div className="flex h-36 items-center justify-center p-2">
                  <img
                    src={rockyCutout}
                    alt="Rocky Companion"
                    className="h-full w-auto object-contain"
                  />
                </div>
              )}
            </div>

            <div className="mt-3 flex-1 space-y-2.5 overflow-y-auto pr-1 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    msg.sender === 'user'
                      ? 'ml-8 rounded-lg border border-[#941522]/30 bg-[#941522] p-2.5 text-right text-white'
                      : 'mr-4 rounded-lg border border-[#941522]/15 bg-white/90 p-2.5 text-[#240609]'
                  }
                >
                  <p className="leading-relaxed">{msg.text}</p>
                  {msg.actionSection && (
                    <button
                      onClick={() => {
                        onNavigate(msg.actionSection!);
                        triggerSpeakAnimation();
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 rounded bg-[#D62935] px-2.5 py-1 text-[10px] font-medium text-white hover:bg-[#941522]"
                    >
                      <span>{msg.actionLabel ?? 'Go to section'}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
              <div ref={feedEndRef} />
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#941522]/15 pt-2.5">
              {rockyQuickPrompts.map((prompt) => (
                <button
                  key={prompt.id}
                  onClick={() => handlePromptClick(prompt.id)}
                  className="rounded border border-[#941522]/25 bg-white/85 px-2 py-1 text-[10px] font-medium text-[#38181c] transition hover:border-[#D62935] hover:text-[#1C080B]"
                >
                  {prompt.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleAskSubmit} className="mt-2.5 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, resume..."
                aria-label="Ask Rocky a question"
                className="min-w-0 flex-1 rounded-md border border-[#941522]/25 bg-white px-3 py-2 text-xs text-[#1C080B] placeholder-[#9e777b] focus:border-[#D62935] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question to Rocky"
                className="inline-flex items-center justify-center rounded-md border border-[#941522] bg-[#941522] px-3 py-2 text-white transition hover:bg-[#D62935]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </aside>
      )}
    </>
  );
};
