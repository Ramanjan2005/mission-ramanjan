import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { crewProfile } from '../data/profile';

interface FinalTransmissionSectionProps {
  onPlayBlip: (freq?: number) => void;
}

export const FinalTransmissionSection: React.FC<
  FinalTransmissionSectionProps
> = ({ onPlayBlip }) => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentNotice, setSentNotice] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [githubNote, setGithubNote] = useState(false);

  const emailContact = crewProfile.contacts.find((c) => c.id === 'email')!;
  const linkedinContact = crewProfile.contacts.find((c) => c.id === 'linkedin')!;
  const githubContact = crewProfile.contacts.find((c) => c.id === 'github')!;
  const resumeContact = crewProfile.contacts.find((c) => c.id === 'resume')!;

  const handleCopyEmail = async () => {
    onPlayBlip(700);
    try {
      await navigator.clipboard.writeText(emailContact.value);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlayBlip(660);

    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    const subject = encodeURIComponent(
      `[MISSION RAMANJAN] Contact from ${senderName.trim()}`
    );
    const body = encodeURIComponent(
      `Sender: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );

    setSentNotice(
      `Message prepared for ${emailContact.value}. Opening your email client.`
    );
    window.location.href = `mailto:${emailContact.value}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="paper-sheet rounded-2xl p-6 sm:p-10 lg:p-12"
    >
      <div className="relative z-10">
        <SectionHeader
          sceneNumber="05"
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Open to software engineering, full-stack development, and AI/ML roles."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="paper-subcard flex flex-col justify-between rounded-xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-editorial text-3xl font-semibold text-[#1C080B]">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4f252a]">
                Reach out via email or LinkedIn, or download my resume.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-md border border-[#941522]/25 bg-white p-3">
                  <a
                    href={emailContact.href}
                    className="flex min-w-0 items-center gap-3 text-sm text-[#1C080B] hover:text-[#941522]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#D62935]" />
                    <span className="truncate font-mono text-xs">
                      {emailContact.value}
                    </span>
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded border border-[#941522]/30 px-2 py-1 font-mono text-[10px] text-[#941522] hover:border-[#D62935]"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={linkedinContact.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => onPlayBlip(640)}
                  className="flex items-center justify-between rounded-md border border-[#941522]/25 bg-white p-3 text-[#1C080B] transition hover:border-[#D62935]"
                >
                  <span className="flex items-center gap-3 font-mono text-xs">
                    <Linkedin className="h-4 w-4 text-[#D62935]" />
                    {linkedinContact.value}
                  </span>
                  <span className="font-mono text-[10px] text-[#941522]">
                    Open ↗
                  </span>
                </a>

                {githubContact.isPlaceholder ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        onPlayBlip(520);
                        setGithubNote((prev) => !prev);
                      }}
                      className="flex w-full items-center justify-between rounded-md border border-[#941522]/25 bg-white p-3 text-left text-[#1C080B] transition hover:border-[#D62935]"
                    >
                      <span className="flex items-center gap-3 font-mono text-xs">
                        <Github className="h-4 w-4 text-[#941522]" />
                        GitHub
                      </span>
                      <span className="font-mono text-[10px] text-[#784348]">
                        Link pending
                      </span>
                    </button>

                    {githubNote && (
                      <div className="rounded-md border border-[#D62935]/35 bg-[#D62935]/10 p-3 text-xs text-[#570B12]">
                        {githubContact.placeholderNote}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={githubContact.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => onPlayBlip(640)}
                    className="flex items-center justify-between rounded-md border border-[#941522]/25 bg-white p-3 text-[#1C080B] transition hover:border-[#D62935]"
                  >
                    <span className="flex items-center gap-3 font-mono text-xs">
                      <Github className="h-4 w-4 text-[#D62935]" />
                      {githubContact.value}
                    </span>
                    <span className="font-mono text-[10px] text-[#941522]">
                      Open ↗
                    </span>
                  </a>
                )}

                <a
                  href={resumeContact.href}
                  download
                  onClick={() => onPlayBlip(740)}
                  className="btn-primary w-full justify-between py-3 text-xs"
                >
                  <span className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Download Resume
                  </span>
                  <span className="font-mono text-[10px]">PDF</span>
                </a>
              </div>
            </div>

            <div className="mt-6 border-t border-[#941522]/15 pt-4 font-mono text-[10px] uppercase tracking-wider text-[#784348]">
              {crewProfile.tagline}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="paper-subcard rounded-xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[#941522]/15 pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#941522]">
                Send a Message
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="tx-name"
                  className="mb-1.5 block text-xs font-medium text-[#38181c]"
                >
                  Name
                </label>
                <input
                  id="tx-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-md border border-[#941522]/25 bg-white px-3.5 py-2.5 text-sm text-[#1C080B] placeholder-[#a88286] focus:border-[#D62935] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="tx-email"
                  className="mb-1.5 block text-xs font-medium text-[#38181c]"
                >
                  Email
                </label>
                <input
                  id="tx-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-md border border-[#941522]/25 bg-white px-3.5 py-2.5 text-sm text-[#1C080B] placeholder-[#a88286] focus:border-[#D62935] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="tx-message"
                className="mb-1.5 block text-xs font-medium text-[#38181c]"
              >
                Message
              </label>
              <textarea
                id="tx-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a role, project idea, or question..."
                className="w-full rounded-md border border-[#941522]/25 bg-white px-3.5 py-2.5 text-sm text-[#1C080B] placeholder-[#a88286] focus:border-[#D62935] focus:outline-none"
              />
            </div>

            {error && (
              <div className="mt-4 rounded-md border border-[#D62935]/50 bg-[#D62935]/10 px-3.5 py-2.5 text-xs text-[#700c15]">
                {error}
              </div>
            )}

            {sentNotice && (
              <div className="mt-4 rounded-md border border-emerald-600/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-800">
                {sentNotice}
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <button type="submit" className="btn-primary text-xs">
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-[#941522]/15 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#784348] sm:flex-row">
          <span>{crewProfile.name}</span>
          <span>{crewProfile.tagline}</span>
        </footer>
      </div>
    </section>
  );
};
