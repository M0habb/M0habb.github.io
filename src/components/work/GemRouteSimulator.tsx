import { useEffect, useMemo, useState } from 'react';
import {
  Accessibility,
  AlertTriangle,
  ArrowUpRight,
  Clock,
  Languages,
  Navigation,
  RotateCw,
  Smartphone,
  Sparkles,
  Volume2,
  WifiOff,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { handleTablistKeyDown } from '../../hooks/useTablistKeyboard';

interface GemRouteSimulatorProps {
  liveUrl?: string;
}

type PreviewMode = 'live' | 'walkthrough';

interface MuseumStop {
  id: string;
  enName: string;
  arName: string;
  walkMin: number;
  lookMin: number;
  crowd: 'Low' | 'Moderate' | 'Peak';
  stepFreeNoteEn: string;
  stepFreeNoteAr: string;
}

const BASE_STOPS: MuseumStop[] = [
  {
    id: 'staircase',
    enName: 'Grand Staircase',
    arName: 'الدرج العظيم',
    walkMin: 3,
    lookMin: 15,
    crowd: 'Low',
    stepFreeNoteEn: 'Panoramic lift alongside axis',
    stepFreeNoteAr: 'مصعد بانورامي موازٍ للمحور',
  },
  {
    id: 'tut',
    enName: 'Tutankhamun Galleries',
    arName: 'قاعات توت عنخ آمون',
    walkMin: 4,
    lookMin: 28,
    crowd: 'Moderate',
    stepFreeNoteEn: 'Level gallery corridor',
    stepFreeNoteAr: 'ممر مستوٍ بدون درجات',
  },
  {
    id: 'khufu',
    enName: "Khufu's Solar Boat",
    arName: 'مركب خوفو الشمسي',
    walkMin: 6,
    lookMin: 18,
    crowd: 'Moderate',
    stepFreeNoteEn: 'Ramp bridge access (+2m)',
    stepFreeNoteAr: 'جسر منحدر مهيأ (+٢ د)',
  },
  {
    id: 'atrium',
    enName: 'Grand Atrium',
    arName: 'البهو العظيم',
    walkMin: 3,
    lookMin: 12,
    crowd: 'Low',
    stepFreeNoteEn: 'Ground-level entry',
    stepFreeNoteAr: 'مدخل على مستوى الأرض',
  },
];

const REROUTED_STOPS: MuseumStop[] = [
  {
    id: 'staircase',
    enName: 'Grand Staircase',
    arName: 'الدرج العظيم',
    walkMin: 2,
    lookMin: 14,
    crowd: 'Low',
    stepFreeNoteEn: 'Panoramic lift · current stop',
    stepFreeNoteAr: 'مصعد بانورامي · موقعك الحالي',
  },
  {
    id: 'atrium',
    enName: 'Grand Atrium',
    arName: 'البهو العظيم',
    walkMin: 3,
    lookMin: 11,
    crowd: 'Low',
    stepFreeNoteEn: 'Ground-level direct bypass',
    stepFreeNoteAr: 'مسار مباشر على مستوى الأرض',
  },
  {
    id: 'khufu',
    enName: "Khufu's Solar Boat",
    arName: 'مركب خوفو الشمسي',
    walkMin: 4,
    lookMin: 16,
    crowd: 'Low',
    stepFreeNoteEn: 'Ramp bridge · clear queue',
    stepFreeNoteAr: 'جسر منحدر · ازدحام منخفض',
  },
  {
    id: 'tut',
    enName: 'Tutankhamun Galleries',
    arName: 'قاعات توت عنخ آمون',
    walkMin: 4,
    lookMin: 21,
    crowd: 'Peak',
    stepFreeNoteEn: 'Deferred until crowd clears',
    stepFreeNoteAr: 'مؤجل لحين هدوء الازدحام',
  },
];

export function GemRouteSimulator({
  liveUrl = 'https://hackteam298.vercel.app/',
}: GemRouteSimulatorProps) {
  const [mode, setMode] = useState<PreviewMode>('live');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeTimedOut, setIframeTimedOut] = useState(false);
  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );
  const [iframeKey, setIframeKey] = useState(0);
  const [rerouted, setRerouted] = useState(false);
  const [stepFree, setStepFree] = useState(false);
  const [audioLang, setAudioLang] = useState<'EN' | 'AR'>('EN');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setIframeTimedOut(false);
    };
    const handleOffline = () => {
      setIsOffline(true);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (mode !== 'live' || iframeLoaded || isOffline) return;
    const timer = window.setTimeout(() => {
      setIframeTimedOut(true);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [mode, iframeLoaded, isOffline, iframeKey]);

  const stops = rerouted ? REROUTED_STOPS : BASE_STOPS;

  const totalMinutes = useMemo(() => {
    return stops.reduce(
      (sum, stop) => sum + stop.walkMin + stop.lookMin + (stepFree && stop.id === 'khufu' ? 2 : 0),
      0,
    );
  }, [stops, stepFree]);

  const crowdBadgeClass = (crowd: MuseumStop['crowd']) => {
    if (crowd === 'Peak') {
      return 'border-signal/50 bg-signal/15 text-signal';
    }
    if (crowd === 'Moderate') {
      return 'border-amber-400/35 bg-amber-400/10 text-amber-300';
    }
    return 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300';
  };

  const handleReloadIframe = () => {
    setIsOffline(typeof navigator !== 'undefined' ? !navigator.onLine : false);
    setIframeLoaded(false);
    setIframeTimedOut(false);
    setIframeKey((k) => k + 1);
  };

  const handleModeChange = (nextMode: PreviewMode) => {
    if (nextMode === 'live' && mode !== 'live') {
      setIframeLoaded(false);
      setIframeTimedOut(false);
    }
    setMode(nextMode);
  };

  const showRecovery = isOffline || (!iframeLoaded && iframeTimedOut);
  const modeIds: readonly PreviewMode[] = ['live', 'walkthrough'];

  return (
    <div className="flex flex-col gap-3.5">
      {/* Top mode switcher */}
      <div className="mx-auto flex w-full max-w-[400px] items-center justify-center">
        <div
          role="tablist"
          aria-label="GEM app preview mode"
          className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[#08080C] p-1"
        >
          {(
            [
              { id: 'live', label: 'Live Mobile App' },
              { id: 'walkthrough', label: 'Route Walkthrough' },
            ] as const
          ).map((tab, idx) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                id={`gem-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`gem-panel-${tab.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => handleModeChange(tab.id)}
                onKeyDown={(e) => handleTablistKeyDown(e, modeIds, idx, handleModeChange, 'gem')}
                className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 active:scale-[0.98] md:min-h-9 ${
                  active ? 'text-bone' : 'text-muted hover:text-bone'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gem-preview-mode-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.12 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full border border-bone/16 bg-elevated"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sleek Mobile Device Frame (390px authentic mobile viewport) */}
      <div className="mx-auto w-full max-w-[400px] rounded-[28px] bg-[#07070A] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)] ring-1 ring-bone/14">
        {/* Phone Top Bar */}
        <div className="flex items-center justify-between gap-2 px-2 pb-2.5 text-xs text-muted">
          <span className="font-mono-telemetry inline-flex items-center gap-1.5 text-bone/90">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            />
            <span>{mode === 'live' ? 'hackteam298.vercel.app' : 'ROUTE WALKTHROUGH'}</span>
          </span>

          {mode === 'live' ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReloadIframe}
                aria-label="Reload live mobile app preview"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-muted transition-colors duration-150 hover:bg-bone/[0.08] hover:text-bone active:scale-[0.95] md:h-8 md:w-8"
              >
                <RotateCw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open hackteam298.vercel.app in a new tab"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-signal transition-colors duration-150 hover:bg-bone/[0.08] hover:text-bone active:scale-[0.95] md:h-8 md:w-8"
              >
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <span className="font-mono-telemetry inline-flex items-center gap-1 text-bone/85">
              <Clock className="h-3 w-3 text-signal" strokeWidth={1.75} aria-hidden="true" />
              <span>{totalMinutes} min</span>
            </span>
          )}
        </div>

        {mode === 'live' ? (
          <div
            role="tabpanel"
            id="gem-panel-live"
            aria-labelledby="gem-tab-live"
            className="relative h-[min(560px,68svh)] w-full overflow-hidden rounded-[20px] bg-[#0A0A0E] sm:h-[min(600px,74svh)]"
          >
            {showRecovery ? (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3.5 bg-[#0A0A0E] px-6 text-center"
              >
                <WifiOff
                  className="h-7 w-7 text-signal"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div className="font-mono-telemetry text-xs font-semibold text-bone">
                  Live preview unavailable
                </div>
                <p className="max-w-[30ch] text-xs leading-relaxed text-muted">
                  Live app preview couldn&apos;t load — you may be offline or on a restricted
                  network.
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleReloadIframe}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-bone/18 bg-elevated px-4 py-2 text-xs font-medium text-bone transition-colors hover:border-signal/60 md:min-h-9"
                  >
                    <RotateCw className="h-3.5 w-3.5 text-signal" strokeWidth={1.75} aria-hidden="true" />
                    <span>Try Again</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('walkthrough')}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-signal px-4 py-2 text-xs font-semibold text-void transition-colors hover:bg-signal-hover md:min-h-9"
                  >
                    <span>Switch to Route Walkthrough</span>
                  </button>
                </div>
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-telemetry inline-flex min-h-11 items-center gap-1 text-xs font-medium text-signal hover:text-bone md:min-h-9"
                >
                  <span>Open in New Tab</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            ) : (
              !iframeLoaded && (
                <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0A0A0E] px-6 text-center">
                  <Smartphone
                    className="h-7 w-7 text-signal opacity-80"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div className="font-mono-telemetry text-xs text-bone/85">
                    Loading hackteam298.vercel.app…
                  </div>
                  <p className="text-xs text-muted">
                    Mobile-first web app preview. You can also open it directly in a new tab or
                    switch to Route Walkthrough.
                  </p>
                </div>
              )
            )}

            {!isOffline && (
              <iframe
                key={iframeKey}
                src={liveUrl}
                title="Your GEM, Your Way — Live Mobile App (hackteam298.vercel.app)"
                loading="lazy"
                referrerPolicy="no-referrer"
                onLoad={() => {
                  setIframeLoaded(true);
                  setIframeTimedOut(false);
                }}
                onError={() => setIframeTimedOut(true)}
                allow="geolocation; autoplay"
                className="h-full w-full border-0 bg-[#0A0A0E]"
              />
            )}
          </div>
        ) : (
          <div
            role="tabpanel"
            id="gem-panel-walkthrough"
            aria-labelledby="gem-tab-walkthrough"
            className="rounded-[20px] bg-surface p-3.5"
          >
            {/* Guided Walkthrough Controls */}
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                aria-pressed={rerouted}
                onClick={() => setRerouted((prev) => !prev)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] md:min-h-9 ${
                  rerouted
                    ? 'border-signal bg-signal text-void font-semibold'
                    : 'border-bone/18 bg-elevated text-bone hover:border-signal/60'
                }`}
              >
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{rerouted ? 'Reset Route' : 'Crowd Spike'}</span>
              </button>

              <button
                type="button"
                aria-pressed={stepFree}
                onClick={() => setStepFree((prev) => !prev)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] md:min-h-9 ${
                  stepFree
                    ? 'border-emerald-400/60 bg-emerald-400/15 text-emerald-300'
                    : 'border-[var(--border-hairline)] bg-void/60 text-muted hover:text-bone'
                }`}
              >
                <Accessibility className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Step-Free</span>
              </button>

              <button
                type="button"
                aria-pressed={audioLang === 'AR'}
                onClick={() => setAudioLang((prev) => (prev === 'EN' ? 'AR' : 'EN'))}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] md:min-h-9 ${
                  audioLang === 'AR'
                    ? 'border-bone/35 bg-elevated text-bone'
                    : 'border-[var(--border-hairline)] bg-void/60 text-muted hover:text-bone'
                }`}
              >
                <Languages className="h-3.5 w-3.5 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono-telemetry">{audioLang === 'EN' ? 'EN / AR' : 'AR'}</span>
              </button>
            </div>

            {/* App header inside phone */}
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
              <div className="min-w-0">
                <div className="font-mono-telemetry text-xs tracking-[0.08em] text-signal uppercase">
                  {rerouted ? 'Replanned From Current Stop' : 'Personalized Route · 4 Stops'}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-bone">
                  <Navigation className="h-3.5 w-3.5 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
                  <span className="truncate">
                    {stepFree ? 'Step-Free Accessible Path (0 stairs)' : 'Optimal Time & Crowd Path'}
                  </span>
                </div>
              </div>

              <span className="font-mono-telemetry inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-elevated px-2.5 py-0.5 text-xs text-bone">
                <Volume2 className="h-3 w-3 text-signal" strokeWidth={1.75} aria-hidden="true" />
                <span>{audioLang}</span>
              </span>
            </div>

            {/* Live reroute reason banner */}
            <AnimatePresence initial={false}>
              {rerouted && (
                <motion.div
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  role="status"
                  aria-live="polite"
                  className="mt-2.5 rounded-[10px] border border-signal/40 bg-signal/12 px-3 py-2 text-xs leading-snug text-bone"
                >
                  <span className="font-semibold text-signal">Replan reason:</span> Deferred
                  Tutankhamun peak crowd · saved{' '}
                  <span className="font-mono-telemetry font-semibold">14 min</span>.
                </motion.div>
              )}
            </AnimatePresence>

            {/* 4-stop itinerary list */}
            <ol className="mt-3 space-y-2">
              {stops.map((stop, idx) => {
                const walk = stop.walkMin + (stepFree && stop.id === 'khufu' ? 2 : 0);
                return (
                  <motion.li
                    key={stop.id}
                    layout={!prefersReducedMotion}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.14 }
                        : { type: 'spring', stiffness: 380, damping: 32 }
                    }
                    className="flex items-start justify-between gap-2.5 rounded-[12px] border border-[var(--border-hairline)] bg-elevated/75 px-3 py-2.5"
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span className="font-mono-telemetry mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-bone/15 bg-void text-xs font-semibold text-signal">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div
                          dir={audioLang === 'AR' ? 'rtl' : 'ltr'}
                          lang={audioLang === 'AR' ? 'ar' : undefined}
                          className="text-[13px] leading-snug font-semibold text-bone [overflow-wrap:anywhere]"
                        >
                          {audioLang === 'AR' ? stop.arName : stop.enName}
                        </div>
                        <div className="font-mono-telemetry mt-0.5 text-xs text-muted">
                          Walk {walk}m · Look {stop.lookMin}m
                        </div>
                        {stepFree && (
                          <div
                            dir={audioLang === 'AR' ? 'rtl' : 'ltr'}
                            lang={audioLang === 'AR' ? 'ar' : undefined}
                            className="mt-0.5 text-xs text-emerald-300/95"
                          >
                            {audioLang === 'AR' ? stop.stepFreeNoteAr : stop.stepFreeNoteEn}
                          </div>
                        )}
                      </div>
                    </div>

                    <span
                      className={`font-mono-telemetry shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium ${crowdBadgeClass(
                        stop.crowd,
                      )}`}
                    >
                      {stop.crowd}
                    </span>
                  </motion.li>
                );
              })}
            </ol>

            {/* Discovery prompt bar */}
            <div
              dir={audioLang === 'AR' ? 'rtl' : 'ltr'}
              lang={audioLang === 'AR' ? 'ar' : undefined}
              className="mt-3 flex items-start gap-2 rounded-[10px] border border-[var(--border-hairline)] bg-void/70 px-3 py-2 text-xs leading-snug text-bone/80"
            >
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
              <span>
                {audioLang === 'AR'
                  ? 'دليل صوتي بالعربية · تنبيه استكشاف: تأمل تماثيل الملوك المصطفة على محور الدرج العظيم.'
                  : 'EN Audio Guide · Discovery Prompt: Spot the royal cartouches aligned along the Grand Staircase axis.'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
