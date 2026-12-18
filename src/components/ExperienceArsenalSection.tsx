import { useState } from 'react';
import { ArrowUpRight, Award, GraduationCap, Languages, Layers } from 'lucide-react';
import {
  CANDIDATE_PROFILE,
  COURSEWORK_LANGUAGES,
  EDUCATION_ENTRIES,
  HONORS_AND_TRAINING,
  SKILL_GROUPS,
  SkillItem,
} from '../data/profile';
import { ALL_PROJECTS } from '../data/projects';
import { SpotlightCard } from './ui/SpotlightCard';

interface ExperienceArsenalSectionProps {
  onJumpToProject: (projectId: string) => void;
}

const PROJECT_TITLE_MAP = new Map(ALL_PROJECTS.map((p) => [p.id, p.title]));

export function ExperienceArsenalSection({ onJumpToProject }: ExperienceArsenalSectionProps) {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const handleSkillClick = (item: SkillItem) => {
    setSelectedSkill((prev) => (prev?.name === item.name ? null : item));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 scroll-mt-16 border-t border-[var(--border-hairline)] bg-void py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="border-b border-[var(--border-hairline)] pb-7">
          <div className="min-w-0">
            <h2
              id="experience-heading"
              className="font-display text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-bone"
            >
              <span>Background &amp; </span>
              <span className="text-signal">Skills</span>
            </h2>
          </div>
        </div>

        {/* 12-col Layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Panel 1: Honors & Training (6 cols) */}
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
              <div className="font-mono-telemetry inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-bone uppercase">
                <Award className="h-4 w-4 text-signal" strokeWidth={1.75} aria-hidden="true" />
                <span>Honors &amp; Training</span>
              </div>
            </div>

            <ol className="relative mt-6 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-[var(--border-hairline)]">
              {HONORS_AND_TRAINING.map((entry) => (
                <li key={`${entry.title}-${entry.period}`} className="relative pl-7">
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 left-0 h-[11px] w-[11px] rounded-full border ${
                      entry.highlight
                        ? 'border-signal bg-signal'
                        : 'border-bone/35 bg-void'
                    }`}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-bone sm:text-xl">
                      {entry.title}
                    </h3>
                    <span className="font-mono-telemetry shrink-0 text-xs text-signal">
                      {entry.period}
                    </span>
                  </div>

                  <p className="font-mono-telemetry mt-1 text-xs text-muted">
                    {entry.organization}
                  </p>

                  <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-bone/82">{entry.summary}</p>

                  {(entry.liveUrl || entry.projectAnchor) && (
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                      {entry.liveUrl && (
                        <a
                          href={entry.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-1 py-2 text-xs font-semibold text-signal transition-colors duration-150 hover:text-bone active:scale-[0.98] md:min-h-9"
                        >
                          <span>{entry.liveLabel ?? 'Open Live App'}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        </a>
                      )}
                      {entry.projectAnchor && (
                        <button
                          type="button"
                          onClick={() => onJumpToProject('gem-hackathon-2026')}
                          className="inline-flex min-h-11 cursor-pointer items-center gap-1 py-2 text-xs font-medium text-muted transition-colors duration-150 hover:text-bone active:scale-[0.98] md:min-h-9"
                        >
                          <span>View project breakdown</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-signal" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </SpotlightCard>

          {/* Panel 2: Education & Languages (6 cols) */}
          <SpotlightCard className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div className="flex h-full flex-col justify-between gap-7">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                  <div className="font-mono-telemetry inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-bone uppercase">
                    <GraduationCap
                      className="h-4 w-4 text-signal"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Education</span>
                  </div>
                </div>

                <ol className="mt-5 divide-y divide-[var(--border-hairline)]">
                  {EDUCATION_ENTRIES.map((edu) => (
                    <li key={edu.institution} className="py-4 first:pt-1 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-bone">
                          {edu.institution}
                          {edu.location ? `, ${edu.location}` : ''}
                        </h3>
                        <span className="font-mono-telemetry shrink-0 text-xs text-muted">
                          {edu.period}
                        </span>
                      </div>

                      <p className="mt-1.5 text-sm leading-relaxed text-bone/82">{edu.degree}</p>

                      <div className="mt-2.5 inline-flex items-center rounded-full border border-signal/35 bg-signal/12 px-3 py-1">
                        <span className="font-mono-telemetry text-xs font-medium text-bone">
                          {edu.highlight}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Languages */}
              <div className="border-t border-[var(--border-hairline)] pt-5">
                <div className="font-mono-telemetry flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-signal uppercase">
                  <Languages className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Languages</span>
                </div>
                <dl className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {CANDIDATE_PROFILE.languages.map((lang) => (
                    <div key={lang.name}>
                      <dt className="font-display text-sm font-bold text-bone">{lang.name}</dt>
                      <dd className="font-mono-telemetry mt-0.5 text-xs text-muted">
                        {lang.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </SpotlightCard>

          {/* Panel 3: Project-Aligned Technical Skills (12 cols) */}
          <div id="skills" className="scroll-mt-24 lg:col-span-12">
            <SpotlightCard className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                <div className="font-mono-telemetry inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-bone uppercase">
                  <Layers className="h-4 w-4 text-signal" strokeWidth={1.75} aria-hidden="true" />
                  <span>Technical Skills</span>
                </div>
                <span className="text-xs text-muted">
                  Click any skill to jump to projects using it
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[var(--border-hairline)]">
                {SKILL_GROUPS.map((group, idx) => (
                  <div
                    key={group.category}
                    className={`min-w-0 ${
                      idx === 0 ? 'md:pr-7' : idx === 1 ? 'md:px-7' : 'md:pl-7'
                    }`}
                  >
                    <h3 className="font-mono-telemetry text-xs font-semibold tracking-[0.08em] text-signal uppercase">
                      {group.category}
                    </h3>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((skill) => {
                        const isSelected = selectedSkill?.name === skill.name;
                        return (
                          <li key={skill.name}>
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => handleSkillClick(skill)}
                              translate="no"
                              className={`font-mono-telemetry inline-flex min-h-11 max-w-full cursor-pointer items-center rounded-full border px-3.5 py-2 text-xs font-medium [overflow-wrap:anywhere] transition-[border-color,background-color,color,transform] duration-150 active:scale-[0.97] md:min-h-9 md:px-3 md:py-1.5 ${
                                isSelected
                                  ? 'border-signal bg-signal/15 text-bone'
                                  : 'border-[var(--border-hairline)] bg-[#08080C] text-bone/88 hover:border-signal/60 hover:bg-elevated hover:text-bone'
                              }`}
                            >
                              {skill.name}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Project Cross-Reference Readout when a skill is clicked */}
              {selectedSkill && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-signal/35 pt-4 text-xs"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-telemetry font-semibold text-signal">
                      {selectedSkill.name}:
                    </span>
                    {selectedSkill.projectIds.length > 0 ? (
                      selectedSkill.projectIds.map((pid) => (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => onJumpToProject(pid)}
                          className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full border border-bone/18 bg-elevated px-3.5 py-1.5 text-xs font-medium text-bone transition-[border-color,transform] duration-150 hover:border-signal/60 active:scale-[0.97] md:min-h-9"
                        >
                          <span>{PROJECT_TITLE_MAP.get(pid) ?? pid}</span>
                          <ArrowUpRight className="h-3 w-3 text-signal" strokeWidth={2} aria-hidden="true" />
                        </button>
                      ))
                    ) : (
                      <span className="text-bone/85">{selectedSkill.note}</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="font-mono-telemetry inline-flex min-h-11 cursor-pointer items-center px-3.5 py-1.5 text-xs text-muted transition-colors duration-150 hover:text-bone md:min-h-9"
                  >
                    Clear
                  </button>
                </div>
              )}

              {/* Honest separation of university coursework languages */}
              <div className="mt-6 border-t border-[var(--border-hairline)] pt-4 text-xs text-muted">
                <span className="font-mono-telemetry text-xs tracking-[0.06em] text-bone/75 uppercase">
                  Coursework Exposure:
                </span>{' '}
                <span translate="no">{COURSEWORK_LANGUAGES.join(' · ')}</span>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
