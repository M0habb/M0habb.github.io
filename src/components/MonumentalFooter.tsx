import { useRef } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { CANDIDATE_PROFILE } from '../data/profile';
import { MagneticButton } from './ui/MagneticButton';

interface MonumentalFooterProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

const STUDIO_EASE = [0.19, 1, 0.22, 1] as const;

export function MonumentalFooter({ onCopyEmail, emailCopied }: MonumentalFooterProps) {
  const prefersReducedMotion = useReducedMotion();
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const headlineInView = useInView(headlineRef, { once: true, amount: 0.05 });
  const showHeadline = prefersReducedMotion || headlineInView;

  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-16 overflow-x-clip border-t border-[var(--border-hairline)] bg-void pt-20 pb-[calc(7.5rem+env(safe-area-inset-bottom,0px))] sm:pt-28 sm:pb-36"
    >
      {/* Subtle radial vermilion atmospheric glow anchored at bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px]"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 108%, rgba(255, 77, 28, 0.18) 0%, rgba(255, 77, 28, 0.04) 48%, rgba(6, 6, 8, 0) 76%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Closing Heading — mobile-safe scale */}
        <h2 ref={headlineRef} className="w-full select-text">
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <motion.span
              initial={prefersReducedMotion ? false : { y: '100%', opacity: 0.01 }}
              animate={showHeadline ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0.01 }}
              transition={{ duration: 0.68, ease: STUDIO_EASE }}
              className="font-display block text-[clamp(2.25rem,6vw,4.75rem)] leading-[0.98] font-extrabold tracking-[-0.035em]"
            >
              <span className="text-bone">Let&apos;s work </span>
              <span className="text-signal">together.</span>
            </motion.span>
          </span>
        </h2>

        <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-bone/80 sm:text-base">
          {CANDIDATE_PROFILE.targetRoles} — {CANDIDATE_PROFILE.availability}. Reach out directly
          for interviews, code walkthroughs, or internship&nbsp;opportunities.
        </p>

        {/* Direct Action Row */}
        <div className="mt-9 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-3.5">
          <MagneticButton
            onClick={onCopyEmail}
            className="min-h-12 cursor-pointer gap-2.5 rounded-full bg-signal px-6 py-3 text-sm font-semibold text-void transition-[background-color,box-shadow] duration-200 hover:bg-signal-hover hover:shadow-[0_8px_24px_-6px_rgba(255,77,28,0.38)]"
          >
            {emailCopied ? (
              <>
                <Check className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>Copied Email</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </MagneticButton>

          <MagneticButton
            as="a"
            href={CANDIDATE_PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 gap-2 rounded-full border border-bone/18 bg-bone/[0.045] px-5 py-3 text-sm font-medium text-bone backdrop-blur-md transition-[border-color,background-color] duration-200 hover:border-signal/65 hover:bg-bone/[0.09]"
          >
            <FileText className="h-4 w-4 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
            <span>Open Resume (PDF)</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
          </MagneticButton>

          <MagneticButton
            as="a"
            href={CANDIDATE_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 gap-2 rounded-full border border-bone/18 bg-bone/[0.045] px-5 py-3 text-sm font-medium text-bone backdrop-blur-md transition-[border-color,background-color] duration-200 hover:border-signal/65 hover:bg-bone/[0.09]"
          >
            <Github className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
          </MagneticButton>

          <MagneticButton
            as="a"
            href={CANDIDATE_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 gap-2 rounded-full border border-bone/18 bg-bone/[0.045] px-5 py-3 text-sm font-medium text-bone backdrop-blur-md transition-[border-color,background-color] duration-200 hover:border-signal/65 hover:bg-bone/[0.09]"
          >
            <Linkedin className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
          </MagneticButton>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono-telemetry text-xs text-muted">
            © 2026 {CANDIDATE_PROFILE.name} · {CANDIDATE_PROFILE.location}
          </p>
          <a
            href={`mailto:${CANDIDATE_PROFILE.email}`}
            className="font-mono-telemetry inline-flex min-h-11 items-center py-2 text-xs text-bone/85 transition-colors duration-150 hover:text-signal md:min-h-9"
          >
            {CANDIDATE_PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
