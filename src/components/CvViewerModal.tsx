import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, FileText, X, ZoomIn, ZoomOut } from 'lucide-react';
import { CANDIDATE_PROFILE } from '../data/profile';

interface CvViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

type ViewerMode = 'crisp' | 'pdf';

export function CvViewerModal({ isOpen, onClose, returnFocusTo }: CvViewerModalProps) {
  const [mode, setMode] = useState<ViewerMode>('crisp');
  const [zoomed, setZoomed] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      setMode('crisp');
      setZoomed(false);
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
  }, [isOpen, returnFocusTo]);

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

  return (
    <div
      inert={!isOpen}
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 ${
        isOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
      }`}
    >
      {/* Backdrop scrim */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-200 ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Centered CV Lightbox */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-viewer-title"
        className={`relative z-10 flex h-[min(92dvh,1040px)] w-full max-w-[960px] flex-col overflow-hidden rounded-[18px] border border-[rgba(243,239,230,0.14)] bg-[#0B0B10]/98 text-bone shadow-[0_32px_96px_rgba(0,0,0,0.86)] transition-[transform,opacity] ease-[var(--ease-out)] motion-reduce:scale-100 motion-reduce:transition-opacity motion-reduce:duration-150 ${
          isOpen
            ? 'pointer-events-auto scale-100 opacity-100 duration-220'
            : 'pointer-events-none scale-[0.96] opacity-0 duration-160'
        }`}
      >
        {/* Top toolbar */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-elevated/75 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-bone/14 bg-surface text-signal">
              <FileText className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id="cv-viewer-title"
                className="font-mono-telemetry truncate text-xs font-medium text-bone sm:text-[13px]"
              >
                {CANDIDATE_PROFILE.cvFilename}
              </h2>
              <p className="font-mono-telemetry text-[11px] text-muted">
                Curriculum Vitae · {CANDIDATE_PROFILE.cvPreviewPages.length} Pages
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Crisp preview vs native PDF toggle */}
            <div
              role="group"
              aria-label="CV display mode"
              className="hidden items-center rounded-full border border-[var(--border-hairline)] bg-surface p-0.5 sm:inline-flex"
            >
              <button
                type="button"
                onClick={() => setMode('crisp')}
                aria-pressed={mode === 'crisp'}
                className={`min-h-8 cursor-pointer rounded-full px-3 text-xs font-medium transition-[background-color,color] duration-150 ${
                  mode === 'crisp'
                    ? 'bg-bone/12 text-bone'
                    : 'text-muted hover:text-bone'
                }`}
              >
                Crisp View
              </button>
              <button
                type="button"
                onClick={() => setMode('pdf')}
                aria-pressed={mode === 'pdf'}
                className={`min-h-8 cursor-pointer rounded-full px-3 text-xs font-medium transition-[background-color,color] duration-150 ${
                  mode === 'pdf'
                    ? 'bg-bone/12 text-bone'
                    : 'text-muted hover:text-bone'
                }`}
              >
                Live PDF
              </button>
            </div>

            {mode === 'crisp' && (
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                aria-label={zoomed ? 'Fit CV to window' : 'Zoom in on CV'}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-bone/16 bg-surface px-3 text-xs font-medium text-bone transition-[border-color,background-color,transform] duration-150 hover:border-signal/60 hover:bg-bone/[0.08] active:scale-[0.97]"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5 text-signal" strokeWidth={1.85} aria-hidden="true" />
                    <span className="hidden sm:inline">Fit</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5 text-signal" strokeWidth={1.85} aria-hidden="true" />
                    <span className="hidden sm:inline">Zoom</span>
                  </>
                )}
              </button>
            )}

            <a
              href={CANDIDATE_PROFILE.cvUrl}
              download={CANDIDATE_PROFILE.cvFilename}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-signal px-3.5 py-1.5 text-xs font-semibold text-void transition-[background-color,transform] duration-150 hover:bg-signal-hover active:scale-[0.97]"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Download</span>
            </a>

            <a
              href={CANDIDATE_PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1 rounded-full border border-bone/16 bg-surface px-3 py-1.5 text-xs font-medium text-bone transition-[border-color,background-color,transform] duration-150 hover:border-signal/60 hover:bg-bone/[0.08] active:scale-[0.97]"
            >
              <span className="hidden sm:inline">New Tab</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-signal" strokeWidth={1.9} aria-hidden="true" />
            </a>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close CV viewer"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-bone/18 bg-surface text-bone transition-[border-color,background-color,transform] duration-150 hover:border-signal/60 hover:bg-bone/[0.08] active:scale-[0.95]"
            >
              <X className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Document viewport */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-auto overscroll-contain bg-[#08080C] p-3 sm:p-6"
        >
          {mode === 'crisp' ? (
            <div
              className={`mx-auto space-y-4 transition-[max-width] duration-200 ease-[var(--ease-out)] sm:space-y-6 ${
                zoomed ? 'w-[min(1180px,140%)] max-w-none' : 'w-full max-w-[780px]'
              }`}
            >
              {CANDIDATE_PROFILE.cvPreviewPages.map((pageSrc, index) => (
                <img
                  key={pageSrc}
                  src={pageSrc}
                  alt={`Mohab Mohamed — Full-resolution Curriculum Vitae (Page ${index + 1} of ${CANDIDATE_PROFILE.cvPreviewPages.length})`}
                  width={1700}
                  height={2200}
                  className="block h-auto w-full rounded-[10px] bg-white shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)] ring-1 ring-bone/12"
                />
              ))}
            </div>
          ) : (
            <div className="h-full min-h-[540px] w-full overflow-hidden rounded-[10px] border border-[var(--border-hairline)] bg-white">
              {isOpen && (
                <iframe
                  src={`${CANDIDATE_PROFILE.cvUrl}#view=FitH`}
                  title="Mohab Mohamed Curriculum Vitae PDF"
                  className="h-full w-full border-0"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
