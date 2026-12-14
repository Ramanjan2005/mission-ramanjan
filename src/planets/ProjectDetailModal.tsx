import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Monitor,
  Sparkles,
  X,
} from 'lucide-react';
import { ProjectMission } from '../data/projects';

interface ProjectDetailModalProps {
  project: ProjectMission | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(null);

  if (!project) return null;

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    isPlaceholder: boolean | undefined,
    type: 'GitHub Repository' | 'Live Demo'
  ) => {
    if (isPlaceholder) {
      e.preventDefault();
      setPlaceholderNotice(
        `${type} for "${project.name}" is an editable placeholder in src/data/projects.ts. Add your published URL there.`
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080304]/85 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="paper-sheet max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4 border-b border-[#941522]/20 pb-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#941522]">
                {project.year}
              </div>
              <h3
                id="project-modal-title"
                className="font-editorial mt-1 text-3xl font-semibold text-[#1C080B] sm:text-4xl"
              >
                {project.name}
              </h3>
              <p className="text-sm text-[#5c2c31]">{project.subtitle}</p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="rounded-md border border-[#941522]/30 bg-white/80 p-2 text-[#570B12] transition hover:border-[#D62935] hover:text-[#1C080B]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="paper-subcard rounded-lg p-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#941522]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Overview
                </div>
                <p className="text-sm leading-relaxed text-[#38181c]">
                  {project.description}
                </p>
              </div>

              <div className="paper-subcard rounded-lg p-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#941522]">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Problem Statement
                </div>
                <p className="text-sm leading-relaxed text-[#38181c]">
                  {project.problemStatement}
                </p>
              </div>
            </div>

            <div>
              <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#941522]">
                <Layers className="h-3.5 w-3.5" />
                Technologies Used
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#941522]/25 bg-white px-3 py-1 text-xs font-medium text-[#570B12]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-[#941522]">
                Key Features
              </div>
              <ul className="space-y-2">
                {project.keyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-md border border-[#941522]/15 bg-white/80 px-3.5 py-2.5 text-sm text-[#240609]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D62935]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#941522]">
                <Monitor className="h-3.5 w-3.5" />
                Architecture Snapshots
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.telemetryScreens.map((screen) => (
                  <div
                    key={screen.title}
                    className="paper-subcard rounded-lg p-4"
                  >
                    <div className="mb-1 font-semibold text-[#1C080B]">
                      {screen.title}
                    </div>
                    <p className="mb-3 text-xs text-[#633439]">
                      {screen.caption}
                    </p>
                    <div className="space-y-1.5 border-t border-[#941522]/15 pt-2.5">
                      {screen.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="flex items-center justify-between font-mono text-[10px]"
                        >
                          <span className="text-[#784348]">{metric.label}</span>
                          <span className="font-medium text-[#941522]">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {placeholderNotice && (
              <div className="rounded-md border border-[#D62935]/40 bg-[#D62935]/10 px-4 py-3 text-xs text-[#570B12]">
                {placeholderNotice}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#941522]/20 pt-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.githubUrl}
                  target={project.githubPlaceholder ? undefined : '_blank'}
                  rel={project.githubPlaceholder ? undefined : 'noreferrer'}
                  onClick={(e) =>
                    handleLinkClick(
                      e,
                      project.githubPlaceholder,
                      'GitHub Repository'
                    )
                  }
                  className="btn-primary text-xs"
                >
                  <Github className="h-4 w-4" />
                  <span>
                    {project.githubPlaceholder
                      ? 'GitHub Repo (Placeholder)'
                      : 'View on GitHub'}
                  </span>
                </a>

                <a
                  href={project.demoUrl}
                  target={project.demoPlaceholder ? undefined : '_blank'}
                  rel={project.demoPlaceholder ? undefined : 'noreferrer'}
                  onClick={(e) =>
                    handleLinkClick(e, project.demoPlaceholder, 'Live Demo')
                  }
                  className="btn-secondary-paper text-xs"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>
                    {project.demoPlaceholder
                      ? 'Live Demo (Placeholder)'
                      : 'Open Live Demo'}
                  </span>
                </a>
              </div>

              <button
                onClick={onClose}
                className="text-xs font-semibold text-[#570B12] hover:text-[#D62935]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
