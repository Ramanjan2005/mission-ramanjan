import React, { Suspense, lazy, useState } from 'react';
import { ArrowRight, ExternalLink, Github, Orbit } from 'lucide-react';
import { CanvasErrorBoundary } from '../components/CanvasErrorBoundary';
import { SectionHeader } from '../components/SectionHeader';
import {
  ProjectMission,
  SolarCategoryPlanet,
  projectMissions,
  solarCategoryPlanets,
} from '../data/projects';
import { ProjectDetailModal } from '../planets/ProjectDetailModal';
import { ExplorerMode } from '../planets/SolarSystem3D';

const SolarSystem3D = lazy(() => import('../planets/SolarSystem3D'));

interface PlanetaryExplorationSceneProps {
  use3D: boolean;
  reducedMotion: boolean;
  onNavigate: (sectionId: string) => void;
  onPlayBlip: (freq?: number) => void;
}

const OrbitalMap2DFallback: React.FC<{
  mode: ExplorerMode;
  selectedId: string | null;
  onSelect: (id: string) => void;
}> = ({ mode, selectedId, onSelect }) => {
  const items =
    mode === 'categories'
      ? solarCategoryPlanets.map((c) => ({
          id: c.id,
          name: c.name,
          subtitle: c.subtitle,
        }))
      : projectMissions.map((p) => ({
          id: p.id,
          name: p.name,
          subtitle: p.subtitle,
        }));

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#080304] p-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8B70] to-[#941522] font-mono text-[9px] font-bold text-white shadow-[0_0_28px_rgba(255,81,72,0.55)]">
          STAR
        </div>
        {items.map((item) => {
          const active = selectedId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`flex flex-col items-center gap-2 rounded-lg border p-3 text-center transition ${
                active
                  ? 'border-[#FF5148] bg-[#570B12]/60'
                  : 'border-[#941522]/40 bg-[#240609]/70 hover:border-[#FF5148]/70'
              }`}
            >
              <span className="h-8 w-8 rounded-full bg-gradient-to-br from-[#FF8B70] to-[#941522]" />
              <span className="text-xs font-semibold text-white">
                {item.name}
              </span>
              <span className="max-w-[135px] text-[10px] text-[#cfb3b5]">
                {item.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const PlanetaryExplorationScene: React.FC<
  PlanetaryExplorationSceneProps
> = ({ use3D, reducedMotion, onNavigate, onPlayBlip }) => {
  const [mode, setMode] = useState<ExplorerMode>('projects');
  const [selectedCategory, setSelectedCategory] =
    useState<SolarCategoryPlanet>(solarCategoryPlanets[0]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('truthlens');
  const [modalProject, setModalProject] = useState<ProjectMission | null>(null);

  const activeProject =
    projectMissions.find((p) => p.id === selectedProjectId) ?? projectMissions[0];

  const handleSelectPlanet = (id: string) => {
    onPlayBlip(540);
    if (mode === 'categories') {
      const cat = solarCategoryPlanets.find((c) => c.id === id);
      if (cat) setSelectedCategory(cat);
    } else {
      setSelectedProjectId(id);
    }
  };

  return (
    <section
      id="planetary-projects"
      className="paper-sheet rounded-2xl p-6 sm:p-10 lg:p-12"
    >
      <div className="relative z-10">
        <SectionHeader
          sceneNumber="03"
          eyebrow="Projects"
          title="Featured Work & Solar Explorer"
          subtitle="Rotate the 3D solar system or click any project card below for architecture and links."
        />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-md border border-[#941522]/25 bg-white/80 p-1">
            <button
              onClick={() => {
                onPlayBlip(660);
                setMode('projects');
              }}
              className={`rounded px-4 py-1.5 text-xs font-medium transition ${
                mode === 'projects'
                  ? 'bg-[#941522] text-white'
                  : 'text-[#3d1e22] hover:text-[#1C080B]'
              }`}
            >
              Projects ({projectMissions.length})
            </button>
            <button
              onClick={() => {
                onPlayBlip(660);
                setMode('categories');
              }}
              className={`rounded px-4 py-1.5 text-xs font-medium transition ${
                mode === 'categories'
                  ? 'bg-[#941522] text-white'
                  : 'text-[#3d1e22] hover:text-[#1C080B]'
              }`}
            >
              Overview ({solarCategoryPlanets.length})
            </button>
          </div>

          <span className="font-mono text-[11px] text-[#784348]">
            Drag to orbit · Scroll to zoom
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative h-[370px] overflow-hidden rounded-xl border-2 border-[#240609]/85 bg-[#080304] shadow-xl sm:h-[440px] lg:col-span-7">
            {use3D ? (
              <CanvasErrorBoundary
                fallback={
                  <OrbitalMap2DFallback
                    mode={mode}
                    selectedId={
                      mode === 'categories'
                        ? selectedCategory.id
                        : selectedProjectId
                    }
                    onSelect={handleSelectPlanet}
                  />
                }
              >
                <Suspense
                  fallback={
                    <OrbitalMap2DFallback
                      mode={mode}
                      selectedId={
                        mode === 'categories'
                          ? selectedCategory.id
                          : selectedProjectId
                      }
                      onSelect={handleSelectPlanet}
                    />
                  }
                >
                  <SolarSystem3D
                    mode={mode}
                    categories={solarCategoryPlanets}
                    projects={projectMissions}
                    selectedId={
                      mode === 'categories'
                        ? selectedCategory.id
                        : selectedProjectId
                    }
                    reducedMotion={reducedMotion}
                    onSelectPlanet={handleSelectPlanet}
                  />
                </Suspense>
              </CanvasErrorBoundary>
            ) : (
              <OrbitalMap2DFallback
                mode={mode}
                selectedId={
                  mode === 'categories' ? selectedCategory.id : selectedProjectId
                }
                onSelect={handleSelectPlanet}
              />
            )}

            <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap gap-1.5 rounded-md border border-[#941522]/45 bg-[#080304]/85 p-2 backdrop-blur-md">
              {mode === 'projects'
                ? projectMissions.map((proj) => (
                    <button
                      key={proj.id}
                      onClick={() => handleSelectPlanet(proj.id)}
                      className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
                        selectedProjectId === proj.id
                          ? 'bg-[#D62935] text-white'
                          : 'text-[#e3c7c9] hover:bg-[#240609] hover:text-white'
                      }`}
                    >
                      {proj.name}
                    </button>
                  ))
                : solarCategoryPlanets.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleSelectPlanet(cat.id)}
                      className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
                        selectedCategory.id === cat.id
                          ? 'bg-[#D62935] text-white'
                          : 'text-[#e3c7c9] hover:bg-[#240609] hover:text-white'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
            </div>
          </div>

          <div className="paper-subcard flex flex-col justify-between rounded-xl p-6 lg:col-span-5">
            {mode === 'projects' ? (
              <>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#941522]">
                    {activeProject.year}
                  </div>
                  <h3 className="font-editorial mt-1 text-3xl font-semibold text-[#1C080B]">
                    {activeProject.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#6b343a]">
                    {activeProject.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#38181c]">
                    {activeProject.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#941522]/25 bg-white px-2.5 py-1 text-[11px] font-medium text-[#570B12]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#941522]/15 pt-4">
                  <button
                    onClick={() => {
                      onPlayBlip(740);
                      setModalProject(activeProject);
                    }}
                    className="btn-primary w-full text-xs"
                  >
                    <Orbit className="h-4 w-4" />
                    <span>Inspect Project</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#941522]">
                    Portfolio Section
                  </div>
                  <h3 className="font-editorial mt-1 text-3xl font-semibold text-[#1C080B]">
                    {selectedCategory.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#6b343a]">
                    {selectedCategory.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#38181c]">
                    {selectedCategory.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {selectedCategory.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-[#941522]/20 bg-white/85 px-3 py-2 text-xs text-[#240609]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#941522]/15 pt-4">
                  <button
                    onClick={() => {
                      onPlayBlip(720);
                      if (selectedCategory.id === 'projects') {
                        setMode('projects');
                      } else {
                        onNavigate(selectedCategory.targetSectionId);
                      }
                    }}
                    className="btn-primary w-full text-xs"
                  >
                    <span>
                      {selectedCategory.id === 'projects'
                        ? 'Browse Projects'
                        : `Go to ${selectedCategory.name}`}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {projectMissions.map((proj) => (
            <article
              key={proj.id}
              className="paper-subcard flex flex-col justify-between rounded-xl p-5 transition hover:border-[#D62935]"
            >
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#941522]">
                    {proj.year}
                  </span>
                  <span className="h-3 w-3 rounded-full bg-gradient-to-br from-[#FF8B70] to-[#941522]" />
                </div>

                <h4 className="font-editorial text-2xl font-semibold text-[#1C080B]">
                  {proj.name}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-[#6b343a]">
                  {proj.subtitle}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#421f23]">
                  {proj.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.technologies.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[#941522]/20 bg-white px-2 py-0.5 text-[10px] font-medium text-[#570B12]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#941522]/15 pt-3">
                <button
                  onClick={() => {
                    onPlayBlip(740);
                    setSelectedProjectId(proj.id);
                    setModalProject(proj);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#941522] hover:text-[#D62935]"
                >
                  <span>View Details</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>

                {!proj.githubPlaceholder && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${proj.name} GitHub source`}
                    className="text-[#570B12] hover:text-[#D62935]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
};
