import { ArrowRight, ArrowUpRight, ChevronDown, ExternalLink, Github, Mail } from 'lucide-react';
import { CANDIDATE_PROFILE } from '../../data/profile';
import { ALL_PROJECTS, ProjectItem, SELECTED_PROJECTS } from '../../data/projects';
import { SpotlightCard } from '../ui/SpotlightCard';
import { MagneticButton } from '../ui/MagneticButton';
import { WidgetErrorBoundary } from '../ui/WidgetErrorBoundary';
import { CollapsibleBody } from '../ui/CollapsibleBody';
import { GemFeatureSpread } from './GemFeatureSpread';
import { VisionBenchmarkLab } from './VisionBenchmarkLab';
import { AwsTopologyWidget } from './AwsTopologyWidget';
import { RedBlackTreeMiniGame } from './RedBlackTreeMiniGame';
import { HotelPipelineWidget } from './HotelPipelineWidget';
import { HivepostSchemaWidget } from './HivepostSchemaWidget';

interface SelectedWorkSectionProps {
  onOpenBreakdown: (project: ProjectItem, trigger?: HTMLElement | null) => void;
  highlightedProjectId?: string | null;
  sectionExpanded: boolean;
  onToggleSection: () => void;
  expandedProjects: Record<string, boolean>;
  onToggleProject: (projectId: string) => void;
  onSetAllProjectsExpanded: (expanded: boolean) => void;
}

function buildWalkthroughMailto(projectTitle: string): string {
  const subject = encodeURIComponent(`Code Walkthrough Request — ${projectTitle}`);
  return `mailto:${CANDIDATE_PROFILE.email}?subject=${subject}`;
}

export function SelectedWorkSection({
  onOpenBreakdown,
  highlightedProjectId,
  sectionExpanded,
  onToggleSection,
  expandedProjects,
  onToggleProject,
  onSetAllProjectsExpanded,
}: SelectedWorkSectionProps) {
  // Swapped order: Hotel Booking Demand promoted to top full-width spread; Scene Style placed in 7-col bento slot.
  const featuredSpreads = SELECTED_PROJECTS.filter((p) =>
    ['hotel-booking-demand', 'booking-platform-aws', 'nodecraft'].includes(p.id),
  );
  const bentoProjects = SELECTED_PROJECTS.filter((p) =>
    ['scene-style-classification', 'hivepost'].includes(p.id),
  );

  const totalProjects = ALL_PROJECTS.length;
  const expandedCount = ALL_PROJECTS.filter((p) => expandedProjects[p.id] ?? true).length;
  const allExpanded = expandedCount === totalProjects;
  const bothBentoExpanded = bentoProjects.every((p) => expandedProjects[p.id] ?? true);
  const gemExpanded = expandedProjects['gem-hackathon-2026'] ?? true;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 scroll-mt-16 border-t border-[var(--border-hairline)] bg-void py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Unified Section Header */}
        <div className="flex flex-col gap-5 border-b border-[var(--border-hairline)] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h2
              id="projects-heading"
              className="font-display text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-bone"
            >
              <span>Selected </span>
              <span className="text-signal">Projects</span>
            </h2>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {sectionExpanded && (
              <button
                type="button"
                onClick={() => onSetAllProjectsExpanded(!allExpanded)}
                aria-label={
                  allExpanded
                    ? `Collapse all ${totalProjects} projects`
                    : `Expand all ${totalProjects} projects`
                }
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-surface px-4 py-2 text-xs font-medium text-muted transition-[border-color,background-color,color,transform] duration-150 hover:border-signal/55 hover:bg-elevated hover:text-bone active:scale-[0.97] sm:min-h-10"
              >
                <span>{allExpanded ? 'Collapse all' : 'Expand all'}</span>
                {!allExpanded && expandedCount > 0 && (
                  <span className="font-mono-telemetry text-xs text-signal">
                    {expandedCount}/{totalProjects}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onToggleSection}
              aria-expanded={sectionExpanded}
              aria-controls="projects-section-body"
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-[border-color,background-color,color,transform] duration-150 active:scale-[0.97] sm:min-h-10 ${
                sectionExpanded
                  ? 'border-bone/18 bg-elevated text-bone hover:border-signal/60 hover:bg-bone/[0.08]'
                  : 'border-signal/55 bg-signal/12 text-bone hover:border-signal hover:bg-signal/18'
              }`}
            >
              <span>{sectionExpanded ? 'Collapse section' : `Expand projects (${totalProjects})`}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-signal transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                  sectionExpanded ? 'rotate-180' : 'rotate-0'
                }`}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {!sectionExpanded && (
          <p className="font-mono-telemetry mt-5 text-xs leading-relaxed text-muted">
            {totalProjects} projects hidden — expand the section to inspect live demos, benchmarks,
            and&nbsp;repositories.
          </p>
        )}

        <CollapsibleBody id="projects-section-body" isOpen={sectionExpanded}>
          {/* Flagship Winner: GEM Hackathon 2026 */}
          <div className="mt-10">
            <GemFeatureSpread
              onOpenBreakdown={onOpenBreakdown}
              highlighted={highlightedProjectId === 'gem-hackathon-2026'}
              isExpanded={gemExpanded}
              onToggleExpand={() => onToggleProject('gem-hackathon-2026')}
            />
          </div>

          {/* Full-Width Engineering Spreads (Hotel ML Studio, AWS Booking, NodeCraft) */}
          <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
            {featuredSpreads.map((project, spreadIdx) => {
              const reversed = spreadIdx % 2 === 1;
              const isHighlighted = highlightedProjectId === project.id;
              const isExpanded = expandedProjects[project.id] ?? true;
              const bodyId = `project-body-${project.id}`;

              return (
                <article
                  key={project.id}
                  id={`project-${project.id}`}
                  aria-labelledby={`project-heading-${project.id}`}
                  className="scroll-mt-24"
                >
                  <SpotlightCard
                    className={`p-6 transition-[border-color,box-shadow] duration-300 sm:p-8 lg:px-10 lg:py-8 ${
                      isHighlighted
                        ? 'border-signal/70 shadow-[0_0_0_1px_rgba(255,77,28,0.45)]'
                        : ''
                    }`}
                  >
                    {/* Always-visible card header */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono-telemetry text-xs font-medium tracking-[0.08em] text-signal uppercase">
                            {project.domain}
                          </span>
                          <span aria-hidden="true" className="text-xs text-muted/60">
                            ·
                          </span>
                          <span className="font-mono-telemetry text-xs text-muted">
                            {project.year}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleProject(project.id)}
                          aria-expanded={isExpanded}
                          aria-controls={bodyId}
                          aria-label={
                            isExpanded ? `Collapse ${project.title}` : `Expand ${project.title}`
                          }
                          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-bone/18 bg-elevated px-3.5 py-2 text-xs font-medium text-bone/90 transition-[border-color,background-color,color,transform] duration-150 hover:border-signal/60 hover:bg-bone/[0.08] hover:text-bone active:scale-[0.97] sm:min-h-9 sm:py-1.5"
                        >
                          <span>{isExpanded ? 'Collapse' : 'Expand'}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 shrink-0 text-signal transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                              isExpanded ? 'rotate-180' : 'rotate-0'
                            }`}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                        <div className="min-w-0">
                          <h3
                            id={`project-heading-${project.id}`}
                            className="font-display text-2xl leading-[1.14] font-bold tracking-[-0.025em] text-balance text-bone sm:text-[1.75rem]"
                          >
                            {project.title}
                          </h3>
                          {project.roleNote && (
                            <p className="font-mono-telemetry mt-1.5 max-w-[54ch] text-xs leading-relaxed text-muted">
                              {project.roleNote}
                            </p>
                          )}
                        </div>

                        {!isExpanded && project.metrics[0] && (
                          <span className="font-mono-telemetry rounded-full border border-signal/30 bg-signal/10 px-3 py-1 text-xs font-medium text-bone">
                            {project.metrics[0]}
                          </span>
                        )}
                      </div>
                    </div>

                    <CollapsibleBody id={bodyId} isOpen={isExpanded}>
                      <div className="mt-6 grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-6 lg:grid-cols-12 lg:items-start lg:gap-10 lg:pt-7">
                        {/* Narrative Column */}
                        <div
                          className={`min-w-0 lg:col-span-5 lg:sticky lg:top-20 ${
                            reversed ? 'lg:order-2' : 'lg:order-1'
                          }`}
                        >
                          <p className="max-w-[54ch] text-sm leading-relaxed text-bone/80 sm:text-[15px]">
                            {project.summary}
                          </p>

                          {/* High-signal metric pills */}
                          <div className="mt-5 flex flex-wrap gap-2">
                            {project.metrics.map((metric) => (
                              <span
                                key={metric}
                                className="font-mono-telemetry rounded-full border border-signal/35 bg-signal/10 px-3 py-1 text-xs font-medium text-bone"
                              >
                                {metric}
                              </span>
                            ))}
                          </div>

                          {/* Stack / Infrastructure list */}
                          <div className="mt-5">
                            <div className="font-mono-telemetry text-xs tracking-[0.08em] text-muted uppercase">
                              {project.stackLabel}
                            </div>
                            <p
                              translate="no"
                              className="font-mono-telemetry mt-1.5 text-xs leading-relaxed text-bone/80"
                            >
                              {project.stack.join(' · ')}
                            </p>
                          </div>

                          {/* Direct Card-Level Actions (Live / GitHub + Technical Breakdown) */}
                          <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-1">
                            {project.liveUrl && (
                              <MagneticButton
                                as="a"
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-11 gap-2 rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-void transition-[background-color,box-shadow] duration-150 hover:bg-signal-hover hover:shadow-[0_8px_22px_-6px_rgba(255,77,28,0.36)]"
                              >
                                <ExternalLink
                                  className="h-4 w-4 shrink-0"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                                <span>{project.liveLabel ?? 'Live Demo'}</span>
                                <ArrowUpRight
                                  className="h-4 w-4 shrink-0"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                              </MagneticButton>
                            )}

                            {project.githubUrl ? (
                              <MagneticButton
                                as="a"
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`min-h-11 gap-2 rounded-full px-5 py-2.5 text-sm transition-[background-color,border-color,box-shadow] duration-150 ${
                                  project.liveUrl
                                    ? 'border border-bone/18 bg-elevated font-medium text-bone hover:border-signal/60 hover:bg-bone/[0.08]'
                                    : 'bg-signal font-semibold text-void hover:bg-signal-hover hover:shadow-[0_8px_22px_-6px_rgba(255,77,28,0.36)]'
                                }`}
                              >
                                <Github
                                  className="h-4 w-4 shrink-0"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                                <span>View on GitHub</span>
                                <ArrowUpRight
                                  className="h-4 w-4 shrink-0"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                              </MagneticButton>
                            ) : (
                              <a
                                href={buildWalkthroughMailto(project.title)}
                                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-bone/18 bg-surface px-4 py-2.5 text-xs font-medium text-bone/90 transition-[border-color,background-color,transform] duration-150 hover:border-signal/60 hover:bg-elevated active:scale-[0.97]"
                              >
                                <Mail
                                  className="h-3.5 w-3.5 shrink-0 text-signal"
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                                <span>{project.repoNote}</span>
                              </a>
                            )}

                            <MagneticButton
                              onClick={(e) => onOpenBreakdown(project, e.currentTarget)}
                              className="min-h-11 cursor-pointer gap-2 rounded-full border border-bone/18 bg-elevated px-5 py-2.5 text-sm font-medium text-bone transition-[border-color,background-color] duration-150 hover:border-signal/65 hover:bg-bone/[0.08]"
                            >
                              <span>Technical Breakdown</span>
                              <ArrowRight
                                className="h-4 w-4 text-signal"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </MagneticButton>
                          </div>
                        </div>

                        {/* Visual / Interactive Engineering Column */}
                        <div
                          className={`min-w-0 border-t border-[var(--border-hairline)] pt-6 lg:col-span-7 lg:border-t-0 lg:pt-0 ${
                            reversed
                              ? 'lg:order-1 lg:border-r lg:pr-8'
                              : 'lg:order-2 lg:border-l lg:pl-8'
                          }`}
                        >
                          {project.id === 'hotel-booking-demand' && (
                            <WidgetErrorBoundary
                              name="City Hotel ML Studio widget"
                              fallbackUrl={project.githubUrl}
                              fallbackLabel="View on GitHub"
                            >
                              <HotelPipelineWidget githubUrl={project.githubUrl} />
                            </WidgetErrorBoundary>
                          )}
                          {project.id === 'booking-platform-aws' && (
                            <WidgetErrorBoundary name="AWS Architecture diagram">
                              <AwsTopologyWidget />
                            </WidgetErrorBoundary>
                          )}
                          {project.id === 'nodecraft' && (
                            <WidgetErrorBoundary
                              name="Red-Black Tree validator"
                              fallbackUrl={project.githubUrl}
                              fallbackLabel="View on GitHub"
                            >
                              <RedBlackTreeMiniGame />
                            </WidgetErrorBoundary>
                          )}
                        </div>
                      </div>
                    </CollapsibleBody>
                  </SpotlightCard>
                </article>
              );
            })}
          </div>

          {/* 2-Column Row for Scene Style Classification (7 cols) & Hivepost (5 cols) */}
          <div
            className={`mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-12 ${
              bothBentoExpanded ? '' : 'lg:items-start'
            }`}
          >
            {bentoProjects.map((project) => {
              const isSceneStyle = project.id === 'scene-style-classification';
              const colSpan = isSceneStyle ? 'lg:col-span-7' : 'lg:col-span-5';
              const isHighlighted = highlightedProjectId === project.id;
              const isExpanded = expandedProjects[project.id] ?? true;
              const bodyId = `project-body-${project.id}`;

              return (
                <article
                  key={project.id}
                  id={`project-${project.id}`}
                  aria-labelledby={`project-heading-${project.id}`}
                  className={`min-w-0 scroll-mt-24 ${colSpan}`}
                >
                  <SpotlightCard
                    className={`p-6 transition-[border-color,box-shadow] duration-300 sm:p-7 ${
                      bothBentoExpanded ? 'h-full' : ''
                    } ${
                      isHighlighted
                        ? 'border-signal/70 shadow-[0_0_0_1px_rgba(255,77,28,0.45)]'
                        : ''
                    }`}
                  >
                    <div className="flex h-full flex-col">
                      {/* Always-visible bento card header */}
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono-telemetry text-xs font-medium tracking-[0.08em] text-signal uppercase">
                              {project.domain}
                            </span>
                            <span aria-hidden="true" className="text-xs text-muted/60">
                              ·
                            </span>
                            <span className="font-mono-telemetry text-xs text-muted">
                              {project.year}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onToggleProject(project.id)}
                            aria-expanded={isExpanded}
                            aria-controls={bodyId}
                            aria-label={
                              isExpanded ? `Collapse ${project.title}` : `Expand ${project.title}`
                            }
                            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-bone/18 bg-elevated px-3.5 py-2 text-xs font-medium text-bone/90 transition-[border-color,background-color,color,transform] duration-150 hover:border-signal/60 hover:bg-bone/[0.08] hover:text-bone active:scale-[0.97] sm:min-h-9 sm:py-1.5"
                          >
                            <span>{isExpanded ? 'Collapse' : 'Expand'}</span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 shrink-0 text-signal transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                                isExpanded ? 'rotate-180' : 'rotate-0'
                              }`}
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <h3
                          id={`project-heading-${project.id}`}
                          className="font-display mt-3.5 text-xl leading-snug font-bold tracking-[-0.02em] text-bone sm:text-2xl"
                        >
                          {project.title}
                        </h3>

                        {project.roleNote && (
                          <p className="font-mono-telemetry mt-1.5 text-xs leading-relaxed text-muted">
                            {project.roleNote}
                          </p>
                        )}

                        {!isExpanded && project.metrics[0] && (
                          <p className="font-mono-telemetry mt-2 text-xs font-medium text-signal">
                            {project.metrics[0]}
                          </p>
                        )}
                      </div>

                      <CollapsibleBody
                        id={bodyId}
                        isOpen={isExpanded}
                        className={bothBentoExpanded ? 'flex-1' : ''}
                        innerClassName="flex h-full flex-col justify-between gap-6"
                      >
                        <div className="mt-4 border-t border-[var(--border-hairline)] pt-4">
                          <p className="max-w-[54ch] text-sm leading-relaxed text-bone/80">
                            {project.summary}
                          </p>

                          <div className="mt-5 border-t border-[var(--border-hairline)] pt-5">
                            {isSceneStyle && project.benchmarks ? (
                              <WidgetErrorBoundary
                                name="Vision Benchmark Lab"
                                fallbackUrl={project.githubUrl}
                                fallbackLabel="View on GitHub"
                              >
                                <VisionBenchmarkLab
                                  benchmarks={project.benchmarks}
                                  githubUrl={project.githubUrl}
                                />
                              </WidgetErrorBoundary>
                            ) : (
                              <WidgetErrorBoundary
                                name="Hivepost Architecture Explorer"
                                fallbackUrl={project.githubUrl}
                                fallbackLabel="View on GitHub"
                              >
                                <HivepostSchemaWidget />
                              </WidgetErrorBoundary>
                            )}
                          </div>
                        </div>

                        <div className="space-y-4 border-t border-[var(--border-hairline)] pt-4">
                          <p
                            translate="no"
                            className="font-mono-telemetry text-xs leading-relaxed text-muted"
                          >
                            {project.stack.join(' · ')}
                          </p>

                          <div className="flex flex-wrap items-center gap-2.5">
                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-signal px-4 py-2 text-xs font-semibold text-void transition-[background-color,transform] duration-150 hover:bg-signal-hover active:scale-[0.97]"
                              >
                                <Github
                                  className="h-3.5 w-3.5 shrink-0"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                                <span>View on GitHub</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 shrink-0"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                              </a>
                            ) : (
                              <a
                                href={buildWalkthroughMailto(project.title)}
                                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-surface px-3.5 py-2 text-xs font-medium text-muted transition-[border-color,color,transform] duration-150 hover:border-signal/55 hover:text-bone active:scale-[0.97]"
                              >
                                <Mail
                                  className="h-3.5 w-3.5 shrink-0 text-signal"
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                                <span>{project.repoNote}</span>
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={(e) => onOpenBreakdown(project, e.currentTarget)}
                              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-bone/18 bg-elevated px-4 py-2 text-xs font-medium text-bone transition-[border-color,background-color,transform] duration-150 hover:border-signal/60 hover:bg-bone/[0.08] active:scale-[0.97]"
                            >
                              <span>Technical Breakdown</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 text-signal"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        </div>
                      </CollapsibleBody>
                    </div>
                  </SpotlightCard>
                </article>
              );
            })}
          </div>
        </CollapsibleBody>
      </div>
    </section>
  );
}
