import { ArrowRight, ArrowUpRight, ChevronDown, Smartphone, Trophy } from 'lucide-react';
import { GEM_CASE_STUDY, ProjectItem } from '../../data/projects';
import { SpotlightCard } from '../ui/SpotlightCard';
import { MagneticButton } from '../ui/MagneticButton';
import { WidgetErrorBoundary } from '../ui/WidgetErrorBoundary';
import { CollapsibleBody } from '../ui/CollapsibleBody';
import { GemRouteSimulator } from './GemRouteSimulator';

interface GemFeatureSpreadProps {
  onOpenBreakdown: (project: ProjectItem, trigger?: HTMLElement | null) => void;
  highlighted?: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export function GemFeatureSpread({
  onOpenBreakdown,
  highlighted,
  isExpanded,
  onToggleExpand,
}: GemFeatureSpreadProps) {
  const liveUrl = GEM_CASE_STUDY.liveUrl ?? 'https://hackteam298.vercel.app/';
  const bodyId = `project-body-${GEM_CASE_STUDY.id}`;

  return (
    <article
      id="project-gem-hackathon-2026"
      aria-labelledby="project-heading-gem"
      className="scroll-mt-24"
    >
      <SpotlightCard
        className={`overflow-hidden border-[rgba(255,77,28,0.22)] bg-surface p-6 transition-[border-color,box-shadow] duration-300 sm:p-8 lg:px-10 lg:py-8 ${
          highlighted ? 'border-signal/75 shadow-[0_0_0_1px_rgba(255,77,28,0.45)]' : ''
        }`}
      >
        {/* Subtle top rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,77,28,0) 0%, rgba(255,77,28,0.65) 35%, rgba(243,239,230,0.2) 75%, rgba(255,77,28,0) 100%)',
          }}
        />

        {/* Always-visible flagship header bar */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-full border border-signal/35 bg-signal/12 px-3 py-1 text-xs font-medium tracking-[0.06em] text-signal uppercase">
              <Trophy className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>1st Place · GEM Hackathon 2026</span>
            </span>

            <button
              type="button"
              onClick={onToggleExpand}
              aria-expanded={isExpanded}
              aria-controls={bodyId}
              aria-label={
                isExpanded
                  ? `Collapse ${GEM_CASE_STUDY.title}`
                  : `Expand ${GEM_CASE_STUDY.title}`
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
            id="project-heading-gem"
            className="font-display mt-4 text-[clamp(1.85rem,3.6vw,3.1rem)] leading-[1.04] font-extrabold tracking-[-0.03em] text-bone"
          >
            <span>Your GEM, </span>
            <span className="text-signal">Your Way</span>
          </h3>

          <p className="font-mono-telemetry mt-2 max-w-[54ch] text-xs tracking-[0.04em] text-muted">
            {GEM_CASE_STUDY.roleNote}
          </p>
        </div>

        <CollapsibleBody id={bodyId} isOpen={isExpanded}>
          <div className="mt-6 grid grid-cols-1 gap-10 border-t border-[var(--border-hairline)] pt-6 sm:mt-7 sm:pt-7 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left column: Narrative & Proof */}
            <div className="relative min-w-0 lg:col-span-6">
              <ul className="max-w-[54ch] space-y-3 text-sm leading-relaxed text-bone/85 sm:text-[15px]">
                {GEM_CASE_STUDY.engineeringDecisions.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Platform & Capabilities */}
              <div className="mt-6">
                <div className="font-mono-telemetry text-xs tracking-[0.08em] text-muted uppercase">
                  {GEM_CASE_STUDY.stackLabel}
                </div>
                <p className="font-mono-telemetry mt-1.5 text-xs leading-relaxed text-bone/80">
                  {GEM_CASE_STUDY.stack.join(' · ')}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton
                  as="a"
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 gap-2 rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-void transition-[background-color,box-shadow] duration-150 hover:bg-signal-hover hover:shadow-[0_8px_22px_-6px_rgba(255,77,28,0.36)]"
                >
                  <Smartphone className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{GEM_CASE_STUDY.liveLabel ?? 'Launch Live Mobile App'}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                </MagneticButton>

                <MagneticButton
                  onClick={(e) => onOpenBreakdown(GEM_CASE_STUDY, e.currentTarget)}
                  className="min-h-11 cursor-pointer gap-2 rounded-full border border-bone/18 bg-elevated px-5 py-2.5 text-sm font-medium text-bone transition-[border-color,background-color] duration-150 hover:border-signal/60 hover:bg-bone/[0.08]"
                >
                  <span>Technical Breakdown</span>
                  <ArrowRight className="h-4 w-4 text-signal" strokeWidth={1.75} aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>

            {/* Right column: Live Mobile App Phone Frame + Interactive Walkthrough */}
            <div className="min-w-0 lg:col-span-6">
              <WidgetErrorBoundary
                name="GEM Live App & Route Walkthrough"
                fallbackUrl={liveUrl}
                fallbackLabel="Launch Live Mobile App"
              >
                <GemRouteSimulator liveUrl={liveUrl} />
              </WidgetErrorBoundary>
            </div>
          </div>
        </CollapsibleBody>
      </SpotlightCard>
    </article>
  );
}
