import { useEffect, useRef } from 'react';
import { ArrowUpRight, ExternalLink, Github, Mail, Smartphone, X } from 'lucide-react';
import { CANDIDATE_PROFILE } from '../../data/profile';
import { ProjectItem } from '../../data/projects';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

export function CaseStudyDrawer({
  project,
  isOpen,
  onClose,
  returnFocusTo,
}: CaseStudyDrawerProps) {
  const panelRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      if (scrollRef.current) {
        scrollRef.current.scrollTop = 0;
      }
      const id = window.requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      if (returnFocusTo && document.contains(returnFocusTo)) {
        returnFocusTo.focus();
      }
    }
  }, [isOpen, project?.id, returnFocusTo]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const walkthroughMailto = project
    ? `mailto:${CANDIDATE_PROFILE.email}?subject=${encodeURIComponent(
        `Code Walkthrough Request — ${project.title}`,
      )}`
    : `mailto:${CANDIDATE_PROFILE.email}`;

  return (
    <div
      inert={!isOpen}
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 ${
        isOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
      }`}
    >
      {/* Backdrop scrim */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/70 transition-opacity duration-200 ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Right-side Drawer Panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-drawer-title"
        style={{
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
        className={`fixed inset-y-0 right-0 flex h-[100dvh] w-full flex-col border-l border-[rgba(243,239,230,0.12)] bg-[#0B0B10]/95 text-bone shadow-[-24px_0_64px_rgba(0,0,0,0.72)] transition-[transform,opacity] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:translate-x-0 motion-reduce:transition-opacity motion-reduce:duration-150 sm:w-[min(700px,94vw)] ${
          isOpen
            ? 'pointer-events-auto translate-x-0 opacity-100 duration-300'
            : 'pointer-events-none translate-x-full opacity-0 duration-200'
        }`}
      >
        {project && (
          <>
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-4 sm:px-7">
              <div className="font-mono-telemetry flex min-w-0 flex-wrap items-center gap-2 text-xs tracking-[0.06em] uppercase">
                <span className="text-signal">{project.domain}</span>
                <span className="text-muted">· {project.year}</span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close technical breakdown"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-bone/18 bg-elevated/80 text-bone transition-[border-color,background-color,transform] duration-150 hover:border-signal/60 hover:bg-bone/[0.08] active:scale-[0.95]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 pb-[calc(2.25rem+env(safe-area-inset-bottom,0px))] sm:px-7"
            >
              <div className="space-y-7">
                <div>
                  <h2
                    id="case-study-drawer-title"
                    className="font-display text-2xl leading-[1.12] font-bold tracking-[-0.025em] text-bone [overflow-wrap:anywhere] sm:text-3xl"
                  >
                    {project.title}
                  </h2>

                  {project.roleNote && (
                    <p className="font-mono-telemetry mt-2 text-xs text-muted">
                      {project.roleNote}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="font-mono-telemetry rounded-full border border-signal/35 bg-signal/12 px-3 py-1 text-xs font-medium text-bone"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                <section aria-labelledby="drawer-problem">
                  <h3
                    id="drawer-problem"
                    className="font-mono-telemetry text-xs font-medium tracking-[0.1em] text-signal uppercase"
                  >
                    Problem &amp; Context
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-bone/85 sm:text-[15px]">
                    {project.problemContext}
                  </p>
                </section>

                <section aria-labelledby="drawer-decisions">
                  <h3
                    id="drawer-decisions"
                    className="font-mono-telemetry text-xs font-medium tracking-[0.1em] text-signal uppercase"
                  >
                    Key Engineering Decisions
                  </h3>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-bone/85 sm:text-[15px]">
                    {project.engineeringDecisions.map((decision) => (
                      <li key={decision} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                        />
                        <span className="min-w-0 [overflow-wrap:anywhere]">{decision}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section aria-labelledby="drawer-results">
                  <h3
                    id="drawer-results"
                    className="font-mono-telemetry text-xs font-medium tracking-[0.1em] text-signal uppercase"
                  >
                    Measured Results &amp; Architecture
                  </h3>
                  <dl className="mt-3 divide-y divide-[var(--border-hairline)] rounded-[12px] border border-[var(--border-hairline)] bg-surface/85">
                    {project.quantifiedResults.map((row) => (
                      <div
                        key={row.metric}
                        className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-3"
                      >
                        <dt className="text-xs font-medium text-muted sm:col-span-4">
                          {row.metric}
                        </dt>
                        <dd className="font-mono-telemetry text-xs font-semibold text-bone sm:col-span-4">
                          {row.value}
                        </dd>
                        <dd className="text-xs leading-relaxed text-muted sm:col-span-4">
                          {row.context}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <section aria-labelledby="drawer-stack">
                  <h3
                    id="drawer-stack"
                    className="font-mono-telemetry text-xs font-medium tracking-[0.1em] text-signal uppercase"
                  >
                    {project.stackLabel}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        translate="no"
                        className="font-mono-telemetry rounded-[6px] border border-[var(--border-hairline)] bg-elevated px-2.5 py-1 text-xs text-bone/90"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-void transition-[background-color,transform] duration-150 hover:bg-signal-hover active:scale-[0.97]"
                    >
                      {project.mobileFirst ? (
                        <Smartphone className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      )}
                      <span>{project.liveLabel ?? 'Launch Live App'}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    </a>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] ${
                        project.liveUrl
                          ? 'border border-bone/18 bg-elevated font-medium text-bone hover:border-signal/60 hover:bg-bone/[0.08]'
                          : 'bg-signal font-semibold text-void hover:bg-signal-hover'
                      }`}
                    >
                      <Github className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>View Repository on GitHub</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    </a>
                  ) : (
                    <>
                      <a
                        href={walkthroughMailto}
                        className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] ${
                          project.liveUrl
                            ? 'border border-bone/18 bg-elevated font-medium text-bone hover:border-signal/60 hover:bg-bone/[0.08]'
                            : 'bg-signal font-semibold text-void hover:bg-signal-hover'
                        }`}
                      >
                        <Mail className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>{project.repoNote}</span>
                      </a>

                      <a
                        href={CANDIDATE_PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-surface px-4 py-2.5 text-xs font-medium text-muted transition-[border-color,color,transform] duration-150 hover:border-signal/60 hover:text-bone active:scale-[0.97]"
                      >
                        <Github className="h-4 w-4 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
                        <span>GitHub Profile</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
