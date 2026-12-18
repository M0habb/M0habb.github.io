import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { BenchmarkRun } from '../../data/projects';
import { handleTablistKeyDown } from '../../hooks/useTablistKeyboard';

interface VisionBenchmarkLabProps {
  benchmarks: BenchmarkRun[];
  githubUrl?: string;
}

type LabTab = 'benchmarks' | 'distillation';

interface DistillationNode {
  id: 'teacher' | 'soft' | 'kl' | 'student';
  title: string;
  desc: string;
}

const DISTILLATION_NODES: DistillationNode[] = [
  {
    id: 'teacher',
    title: 'ResNet-50 Teacher (43.9% Val Top-1)',
    desc: 'Frozen pre-trained ResNet-50 with attention provides inter-class probability structure across 17 interior styles.',
  },
  {
    id: 'soft',
    title: 'Temperature-Softened Logits (T=4)',
    desc: 'Divides teacher and student logits by T=4 before Softmax to expose secondary style similarities beyond hard 1-hot labels.',
  },
  {
    id: 'kl',
    title: 'KL Divergence Loss (α=0.7)',
    desc: 'Weights soft teacher-student KL divergence at α=0.7 alongside 0.3 cross-entropy against ground-truth labels.',
  },
  {
    id: 'student',
    title: 'Scratch PyTorch ViT Student',
    desc: 'Hand-implemented Vision Transformer (patch embedding, multi-head self-attention, pre-norm blocks); full training logs and confusion matrices are published in the GitHub repository.',
  },
];

export function VisionBenchmarkLab({ benchmarks, githubUrl }: VisionBenchmarkLabProps) {
  const [tab, setTab] = useState<LabTab>('benchmarks');
  const [selectedRunId, setSelectedRunId] = useState<string>(benchmarks[0]?.id ?? '');
  const [activeNodeId, setActiveNodeId] = useState<DistillationNode['id']>('kl');
  const prefersReducedMotion = useReducedMotion();

  const selectedRun = benchmarks.find((b) => b.id === selectedRunId) ?? benchmarks[0];
  const activeNode =
    DISTILLATION_NODES.find((n) => n.id === activeNodeId) ?? DISTILLATION_NODES[2];

  const maxScale = 54;
  const chanceOffset = (5.9 / maxScale) * 100;
  const visionTabIds: readonly LabTab[] = ['benchmarks', 'distillation'];

  return (
    <div>
      {/* Header + Segmented Pill Switcher */}
      <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-mono-telemetry text-xs font-medium tracking-[0.08em] text-signal uppercase">
            17-Class Validation Top-1 Benchmark
          </div>
          <div className="mt-0.5 text-xs text-muted">
            Select any run or distillation stage for implementation details
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Vision benchmark view mode"
          className="inline-flex w-fit rounded-full border border-[var(--border-hairline)] bg-surface p-1"
        >
          {(
            [
              { id: 'benchmarks', label: 'Benchmarks' },
              { id: 'distillation', label: 'Distillation Pipeline' },
            ] as const
          ).map((item, idx) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                id={`vision-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`vision-panel-${item.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(item.id)}
                onKeyDown={(e) => handleTablistKeyDown(e, visionTabIds, idx, setTab, 'vision')}
                className={`relative inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 active:scale-[0.98] md:min-h-9 ${
                  active ? 'text-bone' : 'text-muted hover:text-bone'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="vision-lab-tab"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.12 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full border border-bone/14 bg-elevated"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'benchmarks' ? (
        <div
          role="tabpanel"
          id="vision-panel-benchmarks"
          aria-labelledby="vision-tab-benchmarks"
          className="mt-4"
        >
          <div className="space-y-2">
            {benchmarks.map((run, idx) => {
              const isSelected = selectedRun?.id === run.id;
              const ratio = Math.min(1, Math.max(0.04, run.top1 / maxScale));
              const isChance = run.id === 'chance';

              return (
                <button
                  key={run.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedRunId(run.id)}
                  className={`block w-full cursor-pointer rounded-[10px] border px-3 py-2 text-left transition-[background-color,border-color,transform] duration-150 active:scale-[0.99] ${
                    isSelected
                      ? 'border-signal/55 bg-elevated/90'
                      : 'border-transparent bg-surface/60 hover:border-[var(--border-hairline)] hover:bg-surface'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="min-w-0 truncate text-xs font-medium text-bone">
                      {run.shortLabel}
                    </span>
                    <span
                      className={`font-mono-telemetry shrink-0 text-xs font-semibold ${
                        run.highlight ? 'text-signal' : 'text-bone/90'
                      }`}
                    >
                      {run.top1.toFixed(1)}%
                    </span>
                  </div>

                  <div className="relative mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-bone/[0.06]">
                    <div
                      aria-hidden="true"
                      style={{ left: `${chanceOffset}%` }}
                      className="absolute inset-y-0 z-10 w-px border-l border-dashed border-bone/35"
                    />
                    <motion.div
                      aria-hidden="true"
                      initial={prefersReducedMotion ? { scaleX: ratio } : { scaleX: 0 }}
                      whileInView={{ scaleX: ratio }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.1 : 0.6,
                        delay: prefersReducedMotion ? 0 : idx * 0.05,
                        ease: [0.19, 1, 0.22, 1],
                      }}
                      style={{ transformOrigin: 'left center' }}
                      className={`h-full w-full rounded-full ${
                        run.highlight
                          ? 'bg-signal'
                          : isChance
                            ? 'bg-muted/70'
                            : 'bg-bone/75'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {selectedRun && (
            <div
              role="status"
              aria-live="polite"
              className="mt-3.5 border-t border-[var(--border-hairline)] pt-3 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-bone">{selectedRun.model}</span>
                <span className="font-mono-telemetry text-xs font-medium text-signal">
                  {selectedRun.id === 'chance'
                    ? '1 / 17 uniform floor'
                    : `+${(selectedRun.top1 - 5.9).toFixed(1)} pp · ${(selectedRun.top1 / 5.9).toFixed(1)}× chance`}
                </span>
              </div>
              <p className="mt-1 max-w-[58ch] leading-relaxed text-muted">{selectedRun.detail}</p>
            </div>
          )}
        </div>
      ) : (
        <div
          role="tabpanel"
          id="vision-panel-distillation"
          aria-labelledby="vision-tab-distillation"
          className="mt-4"
        >
          <div className="overflow-x-auto overscroll-x-contain py-1">
            <svg
              viewBox="0 0 600 184"
              role="group"
              aria-label="Interactive knowledge distillation pipeline: ResNet-50 Teacher to Temperature-Softened Logits T=4 to KL Divergence Loss alpha=0.7 into Scratch PyTorch ViT Student"
              className="h-auto w-full min-w-[460px]"
            >
              <defs>
                <marker
                  id="kd-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#FF4D1C" />
                </marker>
              </defs>

              {/* Flow paths */}
              <path
                d="M 142 66 L 178 66"
                stroke="rgba(255,77,28,0.6)"
                strokeWidth="1.75"
                fill="none"
                markerEnd="url(#kd-arrow)"
              />
              <path
                d="M 318 66 L 354 66"
                stroke="rgba(255,77,28,0.65)"
                strokeWidth="1.75"
                fill="none"
                markerEnd="url(#kd-arrow)"
              />
              <path
                d="M 424 102 L 424 128 L 318 144"
                stroke="rgba(255,77,28,0.65)"
                strokeWidth="1.75"
                strokeDasharray="4 3"
                fill="none"
                markerEnd="url(#kd-arrow)"
              />

              {/* Animated packet traveling teacher -> soft -> KL */}
              {!prefersReducedMotion && (
                <motion.circle
                  r="3.2"
                  fill="#FF4D1C"
                  initial={{ cx: 142, cy: 66, opacity: 0.9 }}
                  animate={{
                    cx: [142, 178, 318, 354],
                    cy: [66, 66, 66, 66],
                    opacity: [0.3, 1, 1, 0.3],
                  }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
                />
              )}

              {/* Teacher Node */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect ResNet-50 Teacher (43.9% Val Top-1)"
                aria-pressed={activeNodeId === 'teacher'}
                onClick={() => setActiveNodeId('teacher')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveNodeId('teacher');
                  }
                }}
                className="cursor-pointer"
              >
                <rect
                  x="12"
                  y="30"
                  width="130"
                  height="72"
                  rx="8"
                  fill={activeNodeId === 'teacher' ? '#1A1414' : '#0E0E12'}
                  stroke={activeNodeId === 'teacher' ? '#FF4D1C' : 'rgba(243,239,230,0.18)'}
                  strokeWidth={activeNodeId === 'teacher' ? '1.75' : '1.1'}
                />
                <text x="77" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F3EFE6">
                  ResNet-50 Teacher
                </text>
                <text x="77" y="73" textAnchor="middle" fontSize="10" fill="#9B9890">
                  Frozen Weights
                </text>
                <text x="77" y="88" textAnchor="middle" fontSize="10" fill="#FF4D1C">
                  43.9% Val Top-1
                </text>
              </g>

              {/* Softened Logits Node */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Temperature-Softened Logits (T=4)"
                aria-pressed={activeNodeId === 'soft'}
                onClick={() => setActiveNodeId('soft')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveNodeId('soft');
                  }
                }}
                className="cursor-pointer"
              >
                <rect
                  x="182"
                  y="30"
                  width="136"
                  height="72"
                  rx="8"
                  fill={activeNodeId === 'soft' ? '#1A1414' : '#0E0E12'}
                  stroke={activeNodeId === 'soft' ? '#FF4D1C' : 'rgba(243,239,230,0.18)'}
                  strokeWidth={activeNodeId === 'soft' ? '1.75' : '1.1'}
                />
                <text x="250" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F3EFE6">
                  Softened Logits
                </text>
                <text x="250" y="73" textAnchor="middle" fontSize="10" fill="#FF4D1C">
                  Softmax(z / T)
                </text>
                <text x="250" y="88" textAnchor="middle" fontSize="10" fill="#9B9890">
                  Temperature T = 4
                </text>
              </g>

              {/* KL Divergence Loss Node */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect KL Divergence Objective (alpha=0.7)"
                aria-pressed={activeNodeId === 'kl'}
                onClick={() => setActiveNodeId('kl')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveNodeId('kl');
                  }
                }}
                className="cursor-pointer"
              >
                <rect
                  x="358"
                  y="30"
                  width="228"
                  height="72"
                  rx="8"
                  fill={activeNodeId === 'kl' ? '#1A1414' : '#0E0E12'}
                  stroke={activeNodeId === 'kl' ? '#FF4D1C' : 'rgba(243,239,230,0.18)'}
                  strokeWidth={activeNodeId === 'kl' ? '1.75' : '1.1'}
                />
                <text x="472" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F3EFE6">
                  KL Divergence Objective
                </text>
                <text x="472" y="73" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FF4D1C">
                  α = 0.7 · KL + 0.3 · Hard CE
                </text>
                <text x="472" y="88" textAnchor="middle" fontSize="10" fill="#9B9890">
                  Backprop into Student
                </text>
              </g>

              {/* Scratch PyTorch ViT Student */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Scratch PyTorch ViT Student"
                aria-pressed={activeNodeId === 'student'}
                onClick={() => setActiveNodeId('student')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveNodeId('student');
                  }
                }}
                className="cursor-pointer"
              >
                <rect
                  x="12"
                  y="120"
                  width="302"
                  height="52"
                  rx="8"
                  fill={activeNodeId === 'student' ? '#1A1414' : '#0E0E12'}
                  stroke={activeNodeId === 'student' ? '#FF4D1C' : 'rgba(243,239,230,0.22)'}
                  strokeWidth={activeNodeId === 'student' ? '1.75' : '1.1'}
                />
                <text x="163" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F3EFE6">
                  Scratch PyTorch ViT Student
                </text>
                <text x="163" y="159" textAnchor="middle" fontSize="10" fill="#9B9890">
                  Patch Embed → Multi-Head Self-Attention → Pre-Norm Blocks
                </text>
              </g>
            </svg>
          </div>
          <p className="font-mono-telemetry mt-1.5 text-center text-xs text-muted sm:hidden">
            Swipe pipeline horizontally · Tap any stage to inspect
          </p>

          <div
            role="status"
            aria-live="polite"
            className="mt-3 flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 max-w-[58ch]">
              <span className="font-semibold text-bone">{activeNode.title}:</span>{' '}
              <span className="text-muted">{activeNode.desc}</span>
            </div>
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-telemetry inline-flex min-h-11 shrink-0 items-center gap-1 py-1.5 text-xs font-medium text-signal transition-colors duration-150 hover:text-bone md:min-h-8"
              >
                <span>See ViT code</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
