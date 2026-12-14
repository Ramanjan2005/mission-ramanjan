import React from 'react';
import { Award, Download, GraduationCap, MapPin } from 'lucide-react';
import portraitImg from '../assets/ramanjan-portrait.webp';
import { SectionHeader } from '../components/SectionHeader';
import { crewProfile } from '../data/profile';

export const CrewProfileSection: React.FC = () => {
  return (
    <section
      id="crew-profile"
      className="paper-sheet rounded-2xl p-6 sm:p-10 lg:p-12"
    >
      <div className="relative z-10">
        <SectionHeader
          sceneNumber="01"
          eyebrow="About"
          title="Ramanjan Veeri"
          subtitle="Full-stack development, Computer Science & Engineering, and student community leadership."
        />

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="paper-subcard flex flex-col justify-between rounded-xl p-4 sm:p-5 lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-lg border border-[#941522]/25 bg-[#1C080B] shadow-md">
              <img
                src={portraitImg}
                alt="Ramanjan Veeri"
                className="h-full w-full object-cover object-[center_22%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C080B]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4">
                <div className="font-editorial text-2xl font-semibold text-white">
                  {crewProfile.name}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#941522]/15 pt-3 text-xs text-[#4f252a]">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D62935]" />
                Vijayawada, India
              </span>
              <a
                href={`${import.meta.env.BASE_URL}Ramanjan_Veeri_Resume.pdf`}
                download
                className="inline-flex items-center gap-1 font-medium text-[#941522] hover:text-[#D62935]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap gap-2">
                {crewProfile.identities.map((identity) => (
                  <span
                    key={identity}
                    className="rounded-full border border-[#941522]/30 bg-white/80 px-3 py-1 text-xs font-medium text-[#570B12]"
                  >
                    {identity}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#38181c] sm:text-base">
                {crewProfile.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="paper-subcard rounded-lg p-4">
                  <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#941522]">
                    <GraduationCap className="h-4 w-4" />
                    Education
                  </div>
                  <div className="font-semibold text-[#1C080B]">
                    {crewProfile.education.degree}
                  </div>
                  <div className="mt-1 text-xs text-[#542a2f]">
                    {crewProfile.education.institution}, Vijayawada
                  </div>
                </div>

                <div className="paper-subcard rounded-lg p-4">
                  <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#941522]">
                    <Award className="h-4 w-4" />
                    Leadership
                  </div>
                  <div className="font-semibold text-[#1C080B]">
                    Vice President — KL-FOCUS
                  </div>
                  <div className="mt-1 text-xs text-[#542a2f]">
                    CSE Student Body &amp; Event Operations
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#941522]/15 pt-5">
              <div className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-[#8a4c52]">
                Focus Areas
              </div>
              <div className="flex flex-wrap gap-2">
                {crewProfile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-[#941522]/20 bg-white/75 px-2.5 py-1 text-xs text-[#38181c]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
