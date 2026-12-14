import React, { useState } from 'react';
import {
  BriefcaseBusiness,
  Calendar,
  ChevronDown,
  ChevronUp,
  Trophy,
  Users,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import {
  ArchiveLog,
  archiveLogs,
  leadershipRecord,
  missionMetrics,
} from '../data/archives';

interface MissionArchivesSectionProps {
  onPlayBlip: (freq?: number) => void;
}

const filterCategories: Array<'All' | ArchiveLog['category']> = [
  'All',
  'Leadership',
  'Events',
  'Operations',
  'Certifications',
];

export const MissionArchivesSection: React.FC<MissionArchivesSectionProps> = ({
  onPlayBlip,
}) => {
  const [filter, setFilter] = useState<'All' | ArchiveLog['category']>('All');
  const [expandedId, setExpandedId] = useState<string>(archiveLogs[0].id);

  const visibleLogs =
    filter === 'All'
      ? archiveLogs
      : archiveLogs.filter((log) => log.category === filter);

  const toggleLog = (id: string) => {
    onPlayBlip(600);
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="archives"
      className="paper-sheet rounded-2xl p-6 sm:p-10 lg:p-12"
    >
      <div className="relative z-10">
        <SectionHeader
          sceneNumber="04"
          eyebrow="Experience & Milestones"
          title="Leadership & Mission Logs"
          subtitle="Student leadership at KL-FOCUS CSE Student Body, major university fests, and operational milestones."
        />

        <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="paper-subcard rounded-xl p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#941522]/15 pb-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#941522]">
                <BriefcaseBusiness className="h-4 w-4" />
                {leadershipRecord.organization}
              </div>
              <span className="rounded-full border border-[#941522]/30 bg-white px-3 py-0.5 font-mono text-[10px] font-medium text-[#570B12]">
                Active Role
              </span>
            </div>

            <h3 className="font-editorial mt-5 text-3xl font-semibold text-[#1C080B] sm:text-4xl">
              {leadershipRecord.role}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#38181c]">
              {leadershipRecord.overview}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {leadershipRecord.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-[#941522]/15 bg-white/80 p-4"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1C080B]">
                    <Users className="h-3.5 w-3.5 text-[#D62935]" />
                    {pillar.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4f252a]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            {missionMetrics.map((metric) => (
              <div key={metric.label} className="paper-subcard rounded-xl p-5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#8a4c52]">
                  {metric.label}
                </div>
                <div className="font-editorial mt-1 text-4xl font-semibold text-[#941522]">
                  {metric.value}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#4f252a]">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="paper-subcard rounded-xl p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#941522]/15 pb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1C080B]">
              <Trophy className="h-4 w-4 text-[#D62935]" />
              Timeline &amp; Achievements
            </div>

            <div className="flex flex-wrap gap-1.5">
              {filterCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    onPlayBlip(640);
                    setFilter(cat);
                  }}
                  className={`rounded-md border px-3 py-1 text-xs font-medium transition ${
                    filter === cat
                      ? 'border-[#941522] bg-[#941522] text-white'
                      : 'border-[#941522]/25 bg-white text-[#3d1e22] hover:border-[#D62935]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="relative space-y-3 border-l border-[#941522]/30 pl-5 sm:pl-7">
            {visibleLogs.map((log) => {
              const isOpen = expandedId === log.id;
              return (
                <div
                  key={log.id}
                  className="relative rounded-lg border border-[#941522]/20 bg-white/85 transition hover:border-[#D62935]/60"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[27px] top-6 h-3 w-3 rounded-full border sm:-left-[35px] ${
                      isOpen
                        ? 'border-[#941522] bg-[#D62935] shadow-[0_0_10px_rgba(214,41,53,0.45)]'
                        : 'border-[#941522]/50 bg-[#F6EFE8]'
                    }`}
                  />

                  <button
                    onClick={() => toggleLog(log.id)}
                    className="flex w-full items-start justify-between gap-4 p-4 text-left sm:p-5"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-wider">
                        <span className="inline-flex items-center gap-1 text-[#941522]">
                          <Calendar className="h-3 w-3" />
                          {log.date}
                        </span>
                        <span className="rounded border border-[#941522]/25 bg-[#F6EFE8] px-2 py-0.5 text-[#570B12]">
                          {log.category}
                        </span>
                        <span className="text-[#784348]">{log.organization}</span>
                      </div>
                      <h4 className="font-editorial mt-1.5 text-xl font-semibold text-[#1C080B] sm:text-2xl">
                        {log.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4f252a] sm:text-sm">
                        {log.summary}
                      </p>
                    </div>

                    <span className="mt-1 shrink-0 text-[#941522]">
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#941522]/15 bg-[#FAF5F0] px-4 py-4 sm:px-5">
                      <ul className="space-y-1.5 text-xs text-[#38181c] sm:text-sm">
                        {log.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2">
                            <span className="text-[#D62935]">•</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
