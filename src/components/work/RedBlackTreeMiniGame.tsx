import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, Wrench } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

type NodeColor = 'RED' | 'BLACK';
type FaultPreset = 'red-red' | 'black-height' | 'root-color';

interface RbtNodeSpec {
  id: string;
  key: number;
  x: number;
  y: number;
  parentId: string | null;
  side?: 'left' | 'right';
}

const TREE_LAYOUT: RbtNodeSpec[] = [
  { id: 'n40', key: 40, x: 240, y: 40, parentId: null },
  { id: 'n20', key: 20, x: 132, y: 104, parentId: 'n40', side: 'left' },
  { id: 'n60', key: 60, x: 348, y: 104, parentId: 'n40', side: 'right' },
  { id: 'n10', key: 10, x: 76, y: 174, parentId: 'n20', side: 'left' },
  { id: 'n30', key: 30, x: 188, y: 174, parentId: 'n20', side: 'right' },
  { id: 'n50', key: 50, x: 292, y: 174, parentId: 'n60', side: 'left' },
  { id: 'n70', key: 70, x: 404, y: 174, parentId: 'n60', side: 'right' },
];

type ColorMap = Record<string, NodeColor>;

const FAULT_PRESETS: Record<
  FaultPreset,
  {
    label: string;
    broken: ColorMap;
    canonicalFix: ColorMap;
    hint: string;
  }
> = {
  'red-red': {
    label: 'Red-Red',
    broken: { n40: 'BLACK', n20: 'RED', n60: 'RED', n10: 'RED', n30: 'BLACK', n50: 'BLACK', n70: 'BLACK' },
    canonicalFix: { n40: 'BLACK', n20: 'RED', n60: 'RED', n10: 'BLACK', n30: 'BLACK', n50: 'BLACK', n70: 'BLACK' },
    hint: 'Click any node to flip RED ↔ BLACK. Fixing 20 instead of 10 triggers a black-height mismatch.',
  },
  'black-height': {
    label: 'Black-Height',
    broken: { n40: 'BLACK', n20: 'RED', n60: 'BLACK', n10: 'BLACK', n30: 'BLACK', n50: 'BLACK', n70: 'BLACK' },
    canonicalFix: { n40: 'BLACK', n20: 'RED', n60: 'RED', n10: 'BLACK', n30: 'BLACK', n50: 'BLACK', n70: 'BLACK' },
    hint: 'Pure black-height violation (left subtree BH=1, right subtree BH=2). Two distinct valid colorings exist.',
  },
  'root-color': {
    label: 'Root Color',
    broken: { n40: 'RED', n20: 'BLACK', n60: 'BLACK', n10: 'RED', n30: 'RED', n50: 'RED', n70: 'RED' },
    canonicalFix: { n40: 'BLACK', n20: 'BLACK', n60: 'BLACK', n10: 'RED', n30: 'RED', n50: 'RED', n70: 'RED' },
    hint: 'Isolated root-color violation: no red-red edges and uniform black-height, only root 40 is RED.',
  },
};

interface ValidationReport {
  valid: boolean;
  errors: string[];
  blackHeight: number | null;
  violatedNodeIds: Set<string>;
}

function validateTree(
  nodes: Array<RbtNodeSpec & { color: NodeColor }>,
): ValidationReport {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const root = nodes.find((n) => n.parentId === null)!;
  const violatedNodeIds = new Set<string>();
  const errors: string[] = [];

  if (root.color !== 'BLACK') {
    violatedNodeIds.add(root.id);
    errors.push(`ERR_ROOT_COLOR: Root (${root.key}) is RED — root must be BLACK`);
  }

  for (const node of nodes) {
    if (node.parentId) {
      const parent = byId.get(node.parentId);
      if (parent && parent.color === 'RED' && node.color === 'RED') {
        violatedNodeIds.add(node.id);
        violatedNodeIds.add(parent.id);
        errors.push(`ERR_RED_RED: Consecutive RED edge ${parent.key}(R) → ${node.key}(R)`);
      }
    }
  }

  let bhMismatch = false;
  const checkBh = (node: (RbtNodeSpec & { color: NodeColor }) | undefined): number => {
    if (!node) return 0;
    const left = nodes.find((n) => n.parentId === node.id && n.side === 'left');
    const right = nodes.find((n) => n.parentId === node.id && n.side === 'right');
    const l = checkBh(left);
    const r = checkBh(right);
    if (l !== r) {
      bhMismatch = true;
      violatedNodeIds.add(node.id);
    }
    return Math.max(l, r) + (node.color === 'BLACK' ? 1 : 0);
  };

  const totalBh = checkBh(root);
  if (bhMismatch) {
    errors.push('ERR_BLACK_HEIGHT: Unequal black-height across root-to-NIL paths');
  }

  return {
    valid: errors.length === 0,
    errors,
    blackHeight: bhMismatch ? null : totalBh,
    violatedNodeIds,
  };
}

export function RedBlackTreeMiniGame() {
  const [preset, setPreset] = useState<FaultPreset>('red-red');
  const [colors, setColors] = useState<ColorMap>(() => ({ ...FAULT_PRESETS['red-red'].broken }));
  const [moves, setMoves] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [wasValid, setWasValid] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const nodes = useMemo(
    () => TREE_LAYOUT.map((node) => ({ ...node, color: colors[node.id] })),
    [colors],
  );

  const report = useMemo(() => validateTree(nodes), [nodes]);
  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  const loadPreset = (next: FaultPreset) => {
    setPreset(next);
    setColors({ ...FAULT_PRESETS[next].broken });
    setMoves(0);
    setWasValid(false);
  };

  const toggleNodeColor = (id: string) => {
    const nextColors: ColorMap = {
      ...colors,
      [id]: colors[id] === 'RED' ? 'BLACK' : 'RED',
    };
    const nextReport = validateTree(
      TREE_LAYOUT.map((n) => ({ ...n, color: nextColors[n.id] })),
    );
    setColors(nextColors);
    setMoves((m) => m + 1);
    if (nextReport.valid && !wasValid) {
      setSolvedCount((c) => c + 1);
      setWasValid(true);
    } else if (!nextReport.valid) {
      setWasValid(false);
    }
  };

  const handleAutoFix = () => {
    setColors({ ...FAULT_PRESETS[preset].canonicalFix });
    setWasValid(true);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-hairline)] pb-3.5">
        <div>
          <div className="font-mono-telemetry text-xs font-medium tracking-[0.08em] text-signal uppercase">
            Interactive Invariant Validator · 7-Node RBT
          </div>
          <div className="mt-0.5 text-xs text-muted">
            Click any node to flip RED ↔ BLACK and satisfy all three RBT invariants
          </div>
        </div>

        <span
          className={`font-mono-telemetry inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
            report.valid
              ? 'border-emerald-400/45 bg-emerald-400/12 text-emerald-300'
              : 'border-signal/55 bg-signal/15 text-signal'
          }`}
        >
          {report.valid ? (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>{report.valid ? `VALID · BH = ${report.blackHeight}` : 'VIOLATION ACTIVE'}</span>
        </span>
      </div>

      {/* Fault mode selector */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Select Red-Black Tree fault preset"
          className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border-hairline)] bg-surface p-1"
        >
          {(['red-red', 'black-height', 'root-color'] as FaultPreset[]).map((key) => {
            const active = preset === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => loadPreset(key)}
                className={`inline-flex min-h-11 cursor-pointer items-center rounded-full px-3.5 py-1.5 text-xs font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] md:min-h-9 ${
                  active
                    ? 'bg-elevated text-bone shadow-[inset_0_0_0_1px_rgba(243,239,230,0.16)]'
                    : 'text-muted hover:text-bone'
                }`}
              >
                {FAULT_PRESETS[key].label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => loadPreset(preset)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-bone/16 bg-elevated px-3.5 py-1.5 text-xs font-medium text-bone transition-[border-color,transform] duration-150 hover:border-signal/60 active:scale-[0.97] md:min-h-9"
          >
            <RotateCcw className="h-3 w-3 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            disabled={report.valid}
            onClick={handleAutoFix}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-[background-color,opacity,transform] duration-150 active:scale-[0.97] md:min-h-9 ${
              report.valid
                ? 'cursor-not-allowed border border-[var(--border-hairline)] bg-surface text-muted opacity-55'
                : 'cursor-pointer bg-signal text-void hover:bg-signal-hover'
            }`}
          >
            <Wrench className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Show Fix</span>
          </button>
        </div>
      </div>

      {/* Interactive 7-node SVG Red-Black Tree */}
      <div className="mt-3 overflow-x-auto overscroll-x-contain py-1">
        <svg
          viewBox="0 0 480 214"
          role="group"
          aria-label={`Interactive 7-node Red-Black Tree. ${
            report.valid
              ? `Valid tree with black-height ${report.blackHeight}.`
              : report.errors.join(' ')
          }`}
          className="mx-auto h-auto w-full min-w-[440px] max-w-[480px]"
        >
          {/* Edges */}
          {nodes.map((node) => {
            if (!node.parentId) return null;
            const parent = nodeMap.get(node.parentId);
            if (!parent) return null;
            const isRedRed = parent.color === 'RED' && node.color === 'RED';

            return (
              <line
                key={`e-${node.id}`}
                x1={parent.x}
                y1={parent.y}
                x2={node.x}
                y2={node.y}
                stroke={isRedRed ? '#FF4D1C' : 'rgba(243,239,230,0.24)'}
                strokeWidth={isRedRed ? '2.5' : '1.5'}
                strokeDasharray={isRedRed ? '5 3' : undefined}
              />
            );
          })}

          {/* Decorative violation pulse rings rendered outside interactive hit targets */}
          <g aria-hidden="true" className="pointer-events-none">
            {nodes.map((node) => {
              if (!report.violatedNodeIds.has(node.id)) return null;
              return (
                <g key={`ring-${node.id}`} transform={`translate(${node.x}, ${node.y})`}>
                  <motion.circle
                    r="28"
                    fill="none"
                    stroke="#FF4D1C"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                    animate={
                      prefersReducedMotion
                        ? { opacity: 0.9 }
                        : { scale: [1, 1.08, 1], opacity: [0.65, 1, 0.65] }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
                    }
                  />
                </g>
              );
            })}
          </g>

          {/* All 7 Nodes are Directly Toggleable with static hit-target geometry */}
          {nodes.map((node) => {
            const isRed = node.color === 'RED';

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                role="button"
                tabIndex={0}
                aria-label={`Node ${node.key}, currently ${node.color}. Activate to flip color.`}
                onClick={() => toggleNodeColor(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleNodeColor(node.id);
                  }
                }}
                className="cursor-pointer"
              >
                <circle r="26" fill="transparent" />
                <motion.circle
                  r="22"
                  animate={{
                    fill: isRed ? '#FF4D1C' : '#15151B',
                    stroke: isRed ? '#F3EFE6' : 'rgba(243,239,230,0.52)',
                  }}
                  transition={{ duration: 0.2 }}
                  strokeWidth="1.75"
                />
                <text
                  y="-4"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="13.5"
                  fontWeight="700"
                  fill={isRed ? '#060608' : '#F3EFE6'}
                  className="pointer-events-none select-none tabular-nums"
                >
                  {node.key}
                </text>
                <text
                  y="11"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="10"
                  fontWeight="700"
                  fill={isRed ? '#060608' : '#B5B2AA'}
                  className="pointer-events-none select-none"
                >
                  {isRed ? 'R' : 'B'}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="font-mono-telemetry mt-1.5 text-center text-xs text-muted sm:hidden">
        Swipe horizontally to pan tree · Tap any node to flip
      </p>

      {/* Live Validator Output */}
      <div
        role="status"
        aria-live="polite"
        className="mt-3 space-y-1.5 border-t border-[var(--border-hairline)] pt-3"
      >
        {report.valid ? (
          <div className="font-mono-telemetry text-xs font-medium text-emerald-300">
            VALID INVARIANT ✓ · Root BLACK · No Red-Red · Uniform Black-Height = {report.blackHeight}
          </div>
        ) : (
          <ul className="space-y-1">
            {report.errors.map((err) => (
              <li
                key={err}
                className="font-mono-telemetry text-xs font-medium text-signal [overflow-wrap:anywhere]"
              >
                {err}
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs text-muted">
          <span className="max-w-[54ch]">{FAULT_PRESETS[preset].hint}</span>
          <span className="font-mono-telemetry shrink-0 text-xs text-bone/80">
            Moves: {moves} · Solved: {solvedCount}
          </span>
        </div>
      </div>
    </div>
  );
}
