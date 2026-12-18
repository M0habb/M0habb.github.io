import { ArrowDown, ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { CANDIDATE_PROFILE, HERO_PROOF_STRIP } from '../data/profile';
import { useCairoTimezone } from '../hooks/useCairoClock';
import { HeroCvPreview } from './HeroCvPreview';
import { NeuralFieldCanvas } from './NeuralFieldCanvas';
import { MagneticButton } from './ui/MagneticButton';

interface HeroSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onNavigate: (selector: string) => void;
  onOpenCvViewer: (trigger: HTMLElement | null) => void;
}

const HEADER_NAV_ITEMS = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
] as const;

const STUDIO_EASE = [0.19, 1, 0.22, 1] as const;

export function HeroSection({
  onCopyEmail,
  emailCopied,
  onNavigate,
  onOpenCvViewer,
}: HeroSectionProps) {
  const cairoLocation = useCairoTimezone();
  const prefersReducedMotion = useReducedMotion();

  const revealInitial = prefersReducedMotion ? { opacity: 0 } : { y: '104%', opacity: 0.01 };
  const revealAnimate = prefersReducedMotion ? { opacity: 1 } : { y: '0%', opacity: 1 };

  const handleSectionClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-void text-bone"
    >
      {/* Living generative neural attention field */}
      <NeuralFieldCanvas />

      {/* Subtle vignette scrim that preserves both canvas depth and headline legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 76% 68% at 50% 44%, rgba(6, 6, 8, 0.16) 0%, rgba(6, 6, 8, 0.62) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{
          background: 'linear-gradient(to top, rgba(6, 6, 8, 0.96), rgba(6, 6, 8, 0))',
        }}
      />

      {/* Top Navigation Bar */}
      <header className="relative z-20 w-full border-b border-[var(--border-hairline)] bg-void/70 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-4 py-3 sm:px-6 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-6 lg:gap-y-2 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <a
              href="#hero"
              aria-label="Mohab Mohamed — Back to top"
              onClick={(e) => handleSectionClick(e, '#hero')}
              className="inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold tracking-[-0.01em] text-bone transition-colors duration-150 hover:text-signal"
            >
              <span
                aria-hidden="true"
                className="font-mono-telemetry relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] border border-bone/16 bg-surface text-xs font-bold tracking-[-0.04em] text-bone"
              >
                {CANDIDATE_PROFILE.monogram}
                <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
              <span>
                {CANDIDATE_PROFILE.firstName}
                <span className="hidden min-[420px]:inline"> {CANDIDATE_PROFILE.lastName}</span>
              </span>
            </a>

            {/* External quick links on mobile & tablet row 1 */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <a
                href={CANDIDATE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-surface/70 px-2.5 text-xs font-medium text-bone/85 transition-colors duration-150 hover:border-signal/60 hover:text-bone active:scale-[0.97] sm:border-transparent sm:bg-transparent sm:px-3"
              >
                <Github className="h-4 w-4 text-signal sm:hidden" strokeWidth={1.75} aria-hidden="true" />
                <span className="hidden sm:inline">GitHub</span>
                <ArrowUpRight className="hidden h-3.5 w-3.5 text-signal sm:inline" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href={CANDIDATE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-surface/70 px-2.5 text-xs font-medium text-bone/85 transition-colors duration-150 hover:border-signal/60 hover:text-bone active:scale-[0.97] sm:border-transparent sm:bg-transparent sm:px-3"
              >
                <Linkedin className="h-4 w-4 text-signal sm:hidden" strokeWidth={1.75} aria-hidden="true" />
                <span className="hidden sm:inline">LinkedIn</span>
                <ArrowUpRight className="hidden h-3.5 w-3.5 text-signal sm:inline" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href={CANDIDATE_PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 rounded-full border border-bone/18 bg-surface/80 px-3.5 py-2 text-xs font-medium text-bone transition-[border-color,background-color,transform] duration-150 hover:border-signal/60 hover:bg-bone/[0.08] active:scale-[0.97]"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-signal" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Primary In-Page Navigation (visible immediately at load) */}
          <nav
            aria-label="Primary page navigation"
            className="flex flex-wrap items-center justify-between gap-x-0.5 gap-y-1 border-t border-[var(--border-hairline)] pt-2 sm:justify-start sm:gap-2 lg:border-t-0 lg:pt-0"
          >
            {HEADER_NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleSectionClick(e, item.href)}
                className="inline-flex min-h-11 items-center rounded-full px-2 py-1.5 text-[13px] font-medium text-muted transition-colors duration-150 hover:bg-bone/[0.06] hover:text-bone active:scale-[0.97] sm:px-3.5 lg:min-h-10"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* External Profiles & Resume on Desktop */}
          <nav
            aria-label="External profiles and resume"
            className="hidden items-center gap-1.5 lg:flex"
          >
            <MagneticButton
              as="a"
              href={CANDIDATE_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              strength={0.2}
              maxPull={5}
              className="min-h-10 gap-1 rounded-full px-3 py-1.5 text-[13px] font-medium text-bone/85 transition-colors duration-150 hover:bg-bone/[0.06] hover:text-bone"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-signal" strokeWidth={1.75} aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={CANDIDATE_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              strength={0.2}
              maxPull={5}
              className="min-h-10 gap-1 rounded-full px-3 py-1.5 text-[13px] font-medium text-bone/85 transition-colors duration-150 hover:bg-bone/[0.06] hover:text-bone"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-signal" strokeWidth={1.75} aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              as="a"
              id="hero-resume-link"
              href={CANDIDATE_PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={0.2}
              maxPull={5}
              className="min-h-10 gap-1.5 rounded-full border border-bone/18 bg-surface/80 px-3.5 py-1.5 text-[13px] font-medium text-bone transition-[border-color,background-color] duration-150 hover:border-signal/60 hover:bg-bone/[0.08]"
            >
              <FileText className="h-3.5 w-3.5 text-signal" strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted" strokeWidth={1.75} aria-hidden="true" />
            </MagneticButton>
          </nav>
        </div>
      </header>

      {/* Main Identity Centerpiece */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 xl:gap-14">
          {/* Left column: Identity, positioning & primary actions */}
          <div className="min-w-0">
            {/* Candidate Name Front and Center — readable at every viewport width */}
            <h1 className="w-full select-text">
              <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <motion.span
                  initial={revealInitial}
                  animate={revealAnimate}
                  transition={{ duration: 0.78, delay: 0.05, ease: STUDIO_EASE }}
                  className="font-display block text-[clamp(1.5rem,7.2vw,3.6rem)] leading-[0.95] font-extrabold tracking-[-0.035em] uppercase sm:text-[clamp(2.6rem,7vw,4.4rem)] lg:text-[clamp(3.15rem,5.2vw,5.1rem)]"
                >
                  <span className="block text-bone">{CANDIDATE_PROFILE.firstName}</span>
                  <span className="block text-signal">{CANDIDATE_PROFILE.lastName}</span>
                </motion.span>
              </span>
            </h1>

            {/* Clear Role, Degree & Availability Block */}
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: STUDIO_EASE }}
              className="mt-5 max-w-2xl space-y-3 sm:mt-6"
            >
              <p className="font-display text-xl leading-snug font-bold tracking-[-0.02em] text-bone sm:text-2xl lg:text-[1.65rem]">
                {CANDIDATE_PROFILE.degreeLine}
              </p>

              <div className="space-y-1.5">
                <p className="text-sm font-medium text-bone sm:text-[15px]">
                  {CANDIDATE_PROFILE.targetRoles}
                </p>
                <p className="font-mono-telemetry text-xs tracking-[0.04em] text-muted sm:text-[13px]">
                  {cairoLocation} · Remote / Hybrid / On-Site
                </p>
              </div>

              <p className="max-w-[54ch] pt-1 text-[15px] leading-relaxed text-bone/80 sm:text-base">
                {CANDIDATE_PROFILE.valueProposition}
              </p>
            </motion.div>

            {/* Primary Action Row */}
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.3, ease: STUDIO_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8"
            >
              <MagneticButton
                id="hero-primary-cta"
                onClick={() => onNavigate('#projects')}
                className="min-h-12 cursor-pointer gap-2.5 rounded-full bg-signal px-6 py-3 text-sm font-semibold tracking-[-0.01em] text-void transition-[background-color,box-shadow] duration-200 hover:bg-signal-hover hover:shadow-[0_8px_24px_-6px_rgba(255,77,28,0.38)]"
              >
                <span>Explore Projects</span>
                <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={CANDIDATE_PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 gap-2 rounded-full border border-bone/18 bg-bone/[0.045] px-5 py-3 text-sm font-medium text-bone backdrop-blur-md transition-[background-color,border-color] duration-200 hover:border-signal/60 hover:bg-bone/[0.09]"
              >
                <FileText className="h-4 w-4 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
                <span>Open Resume (PDF)</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right column: Live CV preview above direct email pill */}
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <HeroCvPreview onOpenViewer={onOpenCvViewer} />

            {/* Direct Visible Email + 1-Click Copy */}
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.64, delay: 0.32, ease: STUDIO_EASE }}
              className="flex w-fit max-w-full flex-wrap items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-surface/80 py-1 pr-1.5 pl-4 backdrop-blur-md"
            >
              <a
                href={`mailto:${CANDIDATE_PROFILE.email}`}
                className="font-mono-telemetry inline-flex min-h-11 min-w-0 items-center gap-2 py-1.5 text-xs text-bone/90 transition-colors duration-150 hover:text-signal sm:text-[13px] lg:min-h-9"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
                <span className="truncate">{CANDIDATE_PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                aria-label="Copy email address to clipboard"
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-bone/14 bg-elevated px-3.5 py-1.5 text-xs font-medium text-bone transition-[border-color,background-color,transform] duration-150 hover:border-signal/60 hover:bg-bone/[0.09] active:scale-[0.97] lg:min-h-9"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" strokeWidth={2} aria-hidden="true" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Concise Recruiter Proof Strip pinned to bottom of hero */}
      <div className="relative z-20 w-full border-t border-[var(--border-hairline)] bg-void/80 backdrop-blur-md">
        <dl className="mx-auto grid w-full max-w-[1440px] grid-cols-1 divide-y divide-[var(--border-hairline)] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-10">
          {HERO_PROOF_STRIP.map((item, idx) => (
            <div
              key={item.label}
              data-proof-cell="true"
              className={`flex min-w-0 flex-col gap-0.5 py-3.5 sm:odd:pr-5 sm:even:pl-5 lg:px-6 lg:first:pl-0 lg:last:pr-0 ${
                idx >= 2 ? 'sm:border-t sm:border-[var(--border-hairline)] lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-[var(--border-hairline)]' : ''}`}
            >
              <dt className="font-mono-telemetry flex min-h-11 items-center justify-between gap-2 text-xs font-medium tracking-[0.1em] text-signal uppercase lg:min-h-7">
                <span>{item.label}</span>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold tracking-[0.06em] text-signal transition-colors duration-150 hover:text-bone lg:min-h-7"
                  >
                    <span>{item.linkText ?? 'Live'}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </a>
                )}
              </dt>
              <dd className="text-[13px] font-medium text-bone/92">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
