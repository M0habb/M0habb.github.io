import { useState } from 'react';
import { ArrowUpRight, LayoutGrid, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { handleTablistKeyDown } from '../../hooks/useTablistKeyboard';

interface HotelPipelineWidgetProps {
  githubUrl?: string;
}

type HotelTab = 'regression' | 'classification' | 'segmentation' | 'studio';

interface RegressionRun {
  id: string;
  model: string;
  branch: string;
  rmse: number;
  mae: number;
  medae: number;
  r2: number;
  detail: string;
  highlight?: boolean;
}

const REGRESSION_RUNS: RegressionRun[] = [
  {
    id: 'xgb-tuned',
    model: 'XGBoost Regressor (Optuna 50-trial)',
    branch: 'XGBoost',
    rmse: 13.17,
    mae: 7.16,
    medae: 3.95,
    r2: 0.892,
    detail:
      '50 Optuna trials × 5-fold CV with native categorical splits (max_depth=9, 1,322 trees). Cuts test RMSE 37% vs. OLS baseline on n=7,848 held-out bookings.',
    highlight: true,
  },
  {
    id: 'rf-tuned',
    model: 'Random Forest Regressor (Tuned)',
    branch: 'random-forest-regression',
    rmse: 14.75,
    mae: 8.01,
    medae: 4.24,
    r2: 0.865,
    detail:
      '200 trees, max_features=0.7 on original feature space (outperformed PCA-90 Random Forest at €19.71 Val RMSE, showing non-linear tree splits benefit from raw features).',
  },
  {
    id: 'xgb-base',
    model: 'XGBoost Regressor (Baseline)',
    branch: 'XGBoost',
    rmse: 14.87,
    mae: 9.36,
    medae: 6.24,
    r2: 0.862,
    detail:
      'Default tree-rich feature pipeline prior to Optuna hyperparameter optimization.',
  },
  {
    id: 'enet-tuned',
    model: 'ElasticNet L1+L2 (Tuned)',
    branch: 'Tuned-Linear-Regression',
    rmse: 20.26,
    mae: 13.76,
    medae: 10.65,
    r2: 0.744,
    detail:
      'Regularized linear model combining Ridge (L2) and Lasso (L1) penalties over engineered reservation features.',
  },
  {
    id: 'ols-log',
    model: 'Linear Regression OLS (log1p + 6-Dim Ablation)',
    branch: 'main',
    rmse: 20.42,
    mae: 13.84,
    medae: 10.8,
    r2: 0.74,
    detail:
      'TransformedTargetRegressor (log1p ADR) selected across 6 ablation axes: target transform, IQR filtering, cyclic seasonality, agent frequency grouping, customer history, and stay dynamics.',
  },
  {
    id: 'ols-base',
    model: 'Linear Regression OLS (Baseline)',
    branch: 'main',
    rmse: 20.94,
    mae: 14.62,
    medae: 11.15,
    r2: 0.727,
    detail:
      'Unmodified linear baseline evaluated on the identical 7,848 held-out test bookings.',
  },
];

const CLASSIFICATION_RUNS = [
  {
    model: 'Neural Network (MLP · Tuned t=0.25)',
    branch: 'MLPClassifier-',
    rocAuc: '0.747',
    prAuc: '0.569',
    valF1: '0.572',
    testF1: '0.558',
    note: 'Best overall discrimination (0.747 Val / 0.739 Test ROC-AUC; 73.2% accuracy at default t=0.50; threshold sweep to t=0.25 lifts F1 from 0.364 → 0.572).',
    highlight: true,
  },
  {
    model: 'Decision Tree (Tuned)',
    branch: 'decisionTrees / main',
    rocAuc: '0.740',
    prAuc: '0.529',
    valF1: '0.577',
    testF1: '0.554',
    note: 'Highest Val F1 (0.577, 81.4% recall) with interpretable split thresholds and segment-level error analysis.',
  },
  {
    model: 'Gaussian Naive Bayes (Calibrated & Tuned)',
    branch: 'main',
    rocAuc: '0.685',
    prAuc: '0.464',
    valF1: '0.533',
    testF1: '0.515',
    note: '5-fold sigmoid calibration cut Brier score from 0.409 → 0.192; LDA projection raised ROC-AUC to 0.712 over original (0.675) and PCA (0.679).',
  },
];

const GUEST_PERSONAS = [
  {
    name: 'Premium Family / Leisure',
    share: '41.5%',
    adr: '€134/night',
    lead: '89d lead · 3.4 nights',
    cancelRate: '29.8% cancel',
  },
  {
    name: 'Short-Lead Business / Repeat',
    share: '22.2%',
    adr: '€104/night',
    lead: '11d lead · 1.7 nights',
    cancelRate: '16.1% cancel',
  },
  {
    name: 'Long-Lead Budget Online TA',
    share: '36.3%',
    adr: '€95/night',
    lead: '108d lead · 3.8 nights',
    cancelRate: '40.0% cancel',
  },
];

const STUDIO_GROUPS = [
  {
    group: 'Overview & Integrity',
    views: ['Executive Overview', 'Data Explorer & EDA', '31-Var Anti-Leakage Audit'],
  },
  {
    group: 'Models & Tuning',
    views: ['Model Catalog & Specs', 'Compare Models', 'Tuning Lab (Optuna / Grid)'],
  },
  {
    group: 'Inference & Training',
    views: ['Predict Booking Form', 'Batch Predict & Evaluate', 'Train Studio + Live Job Monitor'],
  },
  {
    group: 'Unsupervised & Registry',
    views: ['Guest Segmentation + Dendrograms', 'PCA & LDA Analysis', 'Artifacts & Deployed Bundles'],
  },
];

export function HotelPipelineWidget({ githubUrl }: HotelPipelineWidgetProps) {
  const [tab, setTab] = useState<HotelTab>('regression');
  const [selectedRegId, setSelectedRegId] = useState<string>(REGRESSION_RUNS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const selectedReg =
    REGRESSION_RUNS.find((r) => r.id === selectedRegId) ?? REGRESSION_RUNS[0];
  const hotelTabs: readonly { id: HotelTab; label: string }[] = [
    { id: 'regression', label: 'ADR (€)' },
    { id: 'classification', label: 'Cancel' },
    { id: 'segmentation', label: 'Personas' },
    { id: 'studio', label: '12-Page GUI' },
  ];
  const hotelTabIds = hotelTabs.map((item) => item.id);

  return (
    <div>
      {/* Header + 4-Tab Switcher */}
      <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-3.5">
        <div>
          <div className="font-mono-telemetry text-xs font-medium tracking-[0.08em] text-signal uppercase">
            Multi-Branch Benchmarks &amp; 12-Page ML Studio
          </div>
          <div className="mt-0.5 text-xs text-muted">
            Verified held-out test metrics across 8 branches · Reservation-entry features only
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Hotel ML project view"
          className="inline-flex w-fit flex-wrap gap-1 rounded-2xl border border-[var(--border-hairline)] bg-surface p-1 sm:rounded-full"
        >
          {hotelTabs.map((item, idx) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                id={`hotel-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`hotel-panel-${item.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(item.id)}
                onKeyDown={(e) => handleTablistKeyDown(e, hotelTabIds, idx, setTab, 'hotel')}
                className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 active:scale-[0.98] md:min-h-9 ${
                  active ? 'text-bone' : 'text-muted hover:text-bone'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hotel-studio-tab"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.12 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full border border-bone/16 bg-elevated"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: ADR Regression Benchmark Bars */}
      {tab === 'regression' && (
        <div
          role="tabpanel"
          id="hotel-panel-regression"
          aria-labelledby="hotel-tab-regression"
          className="mt-4"
        >
          <div className="space-y-2">
            {REGRESSION_RUNS.map((run, idx) => {
              const isSelected = selectedReg.id === run.id;
              const barRatio = Math.min(1, Math.max(0.2, run.r2));

              return (
                <button
                  key={run.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedRegId(run.id)}
                  className={`block w-full cursor-pointer rounded-[10px] border px-3 py-2 text-left transition-[background-color,border-color,transform] duration-150 active:scale-[0.99] ${
                    isSelected
                      ? 'border-signal/55 bg-elevated/90'
                      : 'border-transparent bg-surface/60 hover:border-[var(--border-hairline)] hover:bg-surface'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="min-w-0 truncate text-xs font-medium text-bone">
                      {run.model}
                    </span>
                    <span
                      className={`font-mono-telemetry shrink-0 text-xs font-semibold ${
                        run.highlight ? 'text-signal' : 'text-bone/90'
                      }`}
                    >
                      €{run.rmse.toFixed(2)} RMSE · R² {run.r2.toFixed(3)}
                    </span>
                  </div>

                  <div className="relative mt-1.5 h-2 w-full overflow-hidden rounded-full bg-bone/[0.06]">
                    <motion.div
                      aria-hidden="true"
                      initial={prefersReducedMotion ? { scaleX: barRatio } : { scaleX: 0 }}
                      animate={{ scaleX: barRatio }}
                      transition={{
                        duration: prefersReducedMotion ? 0.1 : 0.55,
                        delay: prefersReducedMotion ? 0 : idx * 0.04,
                        ease: [0.19, 1, 0.22, 1],
                      }}
                      style={{ transformOrigin: 'left center' }}
                      className={`h-full w-full rounded-full ${
                        run.highlight ? 'bg-signal' : 'bg-bone/75'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div
            role="status"
            aria-live="polite"
            className="mt-3.5 border-t border-[var(--border-hairline)] pt-3 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-bone">{selectedReg.model}</span>
              <span className="font-mono-telemetry text-xs font-medium text-signal">
                MAE €{selectedReg.mae.toFixed(2)} · MedAE €{selectedReg.medae.toFixed(2)} · branch: {selectedReg.branch}
              </span>
            </div>
            <p className="mt-1 max-w-[58ch] leading-relaxed text-muted">{selectedReg.detail}</p>
          </div>
        </div>
      )}

      {/* TAB 2: Cancellation Classification */}
      {tab === 'classification' && (
        <div
          role="tabpanel"
          id="hotel-panel-classification"
          aria-labelledby="hotel-tab-classification"
          className="mt-4 space-y-2.5"
        >
          {CLASSIFICATION_RUNS.map((row) => (
            <div
              key={row.model}
              className="border-b border-[var(--border-hairline)] py-3 text-xs first:pt-0 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-bone">{row.model}</span>
                <span className="font-mono-telemetry text-xs font-semibold text-signal">
                  ROC-AUC {row.rocAuc} · Val F1 {row.valF1} · Test F1 {row.testF1}
                </span>
              </div>
              <p className="mt-1 max-w-[58ch] leading-relaxed text-muted">{row.note}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: Unsupervised Guest Segmentation & Personas */}
      {tab === 'segmentation' && (
        <div
          role="tabpanel"
          id="hotel-panel-segmentation"
          aria-labelledby="hotel-tab-segmentation"
          className="mt-4 space-y-3"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:divide-x sm:divide-[var(--border-hairline)]">
            <div className="text-xs sm:pr-4">
              <div className="font-mono-telemetry text-xs font-semibold text-signal">
                Agglomerative Hierarchical (PCA-90 · k=2)
              </div>
              <div className="font-mono-telemetry mt-1 text-sm font-semibold text-bone">
                Silhouette 0.226 · DB 1.755
              </div>
              <p className="mt-1 max-w-[54ch] text-muted">
                Authored baseline &amp; tuned Ward linkage runs with dendrogram export and guest
                cohort profiling.
              </p>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-3 text-xs sm:border-t-0 sm:pt-0 sm:pl-4">
              <div className="font-mono-telemetry text-xs font-semibold text-bone/90">
                K-Means Clustering (PCA-90 · k=3 · n=52,318)
              </div>
              <div className="font-mono-telemetry mt-1 text-sm font-semibold text-bone">
                Silhouette 0.180 · CH 11,519
              </div>
              <p className="mt-1 max-w-[54ch] text-muted">
                7 PCA components (90% variance) outperformed raw features (0.159) and surfaced 3
                actionable cohorts.
              </p>
            </div>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-3">
            <div className="font-mono-telemetry text-xs font-medium tracking-[0.06em] text-signal uppercase">
              Discovered K-Means Guest Personas (Post-Hoc Cancel Rate)
            </div>
            <div className="mt-2.5 grid grid-cols-1 divide-y divide-[var(--border-hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {GUEST_PERSONAS.map((persona, idx) => (
                <div
                  key={persona.name}
                  className={`py-2.5 text-xs first:pt-0 last:pb-0 sm:py-0 ${
                    idx === 0 ? 'sm:pr-3' : idx === 1 ? 'sm:px-3' : 'sm:pl-3'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="font-semibold text-bone">{persona.share}</span>
                    <span className="font-mono-telemetry text-xs text-signal">
                      {persona.adr}
                    </span>
                  </div>
                  <div className="mt-1 font-medium text-bone/90">{persona.name}</div>
                  <div className="font-mono-telemetry mt-1 text-xs text-muted">
                    {persona.lead}
                  </div>
                  <div className="font-mono-telemetry mt-0.5 text-xs text-bone/80">
                    {persona.cancelRate}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 12-Page Streamlit + React/D3 ML Studio GUI */}
      {tab === 'studio' && (
        <div
          role="tabpanel"
          id="hotel-panel-studio"
          aria-labelledby="hotel-tab-studio"
          className="mt-4 space-y-3"
        >
          <div className="flex items-start gap-2.5 text-xs">
            <LayoutGrid className="mt-0.5 h-4 w-4 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
            <div className="min-w-0">
              <span className="font-semibold text-bone">
                City Hotel H2 — Demand Intelligence Studio:
              </span>{' '}
              <span className="text-muted">
                12-page Streamlit app embedding a custom esbuild React 19 + TypeScript + D3 charting
                bundle (<code className="font-mono-telemetry text-bone/90">bklit_bundle.js</code>),
                live background training job monitor, interactive CLI, and versioned{' '}
                <code className="font-mono-telemetry text-bone/90">joblib</code> +{' '}
                <code className="font-mono-telemetry text-bone/90">model_card.json</code> registry.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-3 sm:grid-cols-2">
            {STUDIO_GROUPS.map((grp) => (
              <div key={grp.group} className="min-w-0">
                <div className="font-mono-telemetry text-xs font-semibold tracking-[0.06em] text-signal uppercase">
                  {grp.group}
                </div>
                <ul className="mt-2 space-y-1 text-xs text-bone/85">
                  {grp.views.map((view) => (
                    <li key={view} className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-signal" />
                      <span>{view}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {githubUrl && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs">
              <span className="inline-flex items-center gap-1.5 text-muted">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  Includes interactive CLI (
                  <code className="font-mono-telemetry text-bone/90">src/cli/</code>) &amp; 6{' '}
                  <code className="font-mono-telemetry text-bone/90">pytest</code> pipeline/UI test
                  files
                </span>
              </span>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-telemetry inline-flex min-h-11 shrink-0 items-center gap-1 py-1.5 text-xs font-medium text-signal hover:text-bone md:min-h-8"
              >
                <span>Inspect repo</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
