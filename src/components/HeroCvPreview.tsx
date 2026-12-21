import { ArrowUpRight, Download, FileText, Maximize2 } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { CANDIDATE_PROFILE } from '../data/profile';
import { SpotlightCard } from './ui/SpotlightCard';

interface HeroCvPreviewProps {
  onOpenViewer: (trigger: HTMLElement | null) => void;
}

const STUDIO_EASE = [0.19, 1, 0.22, 1] as const;

export function HeroCvPreview({ onOpenViewer }: HeroCvPreviewProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.68, delay: 0.22, ease: STUDIO_EASE }}
      className="w-full max-w-[360px] lg:w-[min(25.5vw,364px,calc((100svh-272px)*0.772))] lg:min-w-[260px]"
    >
      <SpotlightCard className="overflow-hidden bg-surface/90 shadow-[0_28px_64px_-22px_rgba(0,0,0,0.88)] backdrop-blur-md">
        {/* Compact document header */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-elevated/80 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <FileText className="h-3.5 w-3.5 shrink-0 text-signal" strokeWidth={1.85} aria-hidden="true" />
            <span className="font-mono-telemetry truncate text-[11px] font-medium tracking-[0.02em] text-bone/90">
              {CANDIDATE_PROFILE.cvFilename}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={(e) => onOpenViewer(e.currentTarget)}
              aria-label="Expand CV to full screen"
              title="Expand CV"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-transparent text-muted transition-[color,background-color,border-color,transform] duration-150 hover:border-bone/16 hover:bg-bone/[0.07] hover:text-bone active:scale-[0.95]"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
            </button>

            <a
              href={CANDIDATE_PROFILE.cvUrl}
              download={CANDIDATE_PROFILE.cvFilename}
              aria-label="Download CV PDF"
              title="Download PDF"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-muted transition-[color,background-color,border-color,transform] duration-150 hover:border-bone/16 hover:bg-bone/[0.07] hover:text-bone active:scale-[0.95]"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
            </a>

            <a
              href={CANDIDATE_PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open CV PDF in new tab"
              title="Open PDF in new tab"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-muted transition-[color,background-color,border-color,transform] duration-150 hover:border-signal/55 hover:bg-bone/[0.07] hover:text-signal active:scale-[0.95]"
            >
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Crisp rendered CV sheet (page 1 preview) */}
        <div className="bg-[#09090D] p-2.5">
          <button
            type="button"
            onClick={(e) => onOpenViewer(e.currentTarget)}
            aria-label="Inspect full-size CV of Mohab Mohamed"
            className="group relative block aspect-[1700/2200] w-full cursor-pointer overflow-hidden rounded-[8px] bg-white text-left shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)] ring-1 ring-bone/10 transition-transform duration-150 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            <img
              src={CANDIDATE_PROFILE.cvPreviewUrl}
              alt="Mohab Mohamed — Curriculum Vitae (Page 1 of 2)"
              width={1700}
              height={2200}
              fetchPriority="high"
              decoding="async"
              className="block h-full w-full object-cover object-top transition-transform duration-300 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.018] motion-reduce:transform-none"
            />

            {/* Subtle interactive affordance revealed on hover or keyboard focus */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/55 via-transparent to-transparent opacity-0 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <span
              aria-hidden="true"
              className="font-mono-telemetry pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full border border-bone/20 bg-void/90 px-3 py-1.5 text-[11px] font-medium text-bone opacity-0 shadow-lg backdrop-blur-md transition-[opacity,transform] duration-200 ease-[var(--ease-out)] translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:translate-y-0"
            >
              <Maximize2 className="h-3 w-3 text-signal" strokeWidth={2} />
              <span>Expand CV</span>
            </span>
          </button>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
