import { useEffect, useRef, useState } from 'react';
import { Activity, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

type AwsLayerId = 'client' | 'route53' | 'cloudfront' | 'ecs' | 'rds' | 'whatsapp';

interface AwsStep {
  id: AwsLayerId;
  label: string;
  x: number;
  y: number;
  note: string;
}

const TRACE_SEQUENCE: AwsStep[] = [
  {
    id: 'client',
    label: 'Client',
    x: 56,
    y: 94,
    note: 'Browser / customer initiates a reservation or schedule request over HTTPS.',
  },
  {
    id: 'route53',
    label: 'Route 53',
    x: 162,
    y: 94,
    note: 'Amazon Route 53 resolves custom DNS records to the CloudFront distribution.',
  },
  {
    id: 'cloudfront',
    label: 'CloudFront',
    x: 274,
    y: 94,
    note: 'Amazon CloudFront handles TLS edge delivery and forwards API traffic to ECS.',
  },
  {
    id: 'ecs',
    label: 'ECS Containers',
    x: 392,
    y: 94,
    note: 'Dockerized booking app on AWS ECS validates schedules and executes reservation workflows.',
  },
  {
    id: 'rds',
    label: 'RDS PostgreSQL',
    x: 522,
    y: 94,
    note: 'Transactional read/write persisted in managed Amazon RDS PostgreSQL under scoped IAM.',
  },
  {
    id: 'ecs',
    label: 'ECS Confirmations',
    x: 392,
    y: 94,
    note: 'Automated booking confirmation & reminder queued from ECS workers.',
  },
];

const LAYER_INFO: Record<AwsLayerId, { title: string; detail: string }> = {
  client: {
    title: 'Client Request',
    detail: 'End-user booking portal requesting availability, scheduling, and confirmation status.',
  },
  route53: {
    title: 'Amazon Route 53 (DNS)',
    detail: 'Managed DNS routing directing domain traffic cleanly to the CloudFront edge layer.',
  },
  cloudfront: {
    title: 'Amazon CloudFront (CDN)',
    detail: 'Edge delivery serving static assets and proxying booking API traffic over HTTPS.',
  },
  ecs: {
    title: 'AWS ECS (Docker Compute)',
    detail: 'Containerized application tier executing booking logic, scheduling, and automated reminders.',
  },
  rds: {
    title: 'Amazon RDS PostgreSQL',
    detail: 'Managed relational database storing reservations, schedules, and reminder states.',
  },
  whatsapp: {
    title: 'WhatsApp Messaging Hook (Next Milestone)',
    detail: 'Outbound WhatsApp confirmation & reminder delivery currently being integrated into the ECS reminder pipeline.',
  },
};

export function AwsTopologyWidget() {
  const [selectedLayer, setSelectedLayer] = useState<AwsLayerId>('ecs');
  const [tracing, setTracing] = useState(false);
  const [traceIdx, setTraceIdx] = useState<number>(-1);
  const timersRef = useRef<number[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const selectLayer = (id: AwsLayerId) => {
    clearTimers();
    setTracing(false);
    setTraceIdx(-1);
    setSelectedLayer(id);
  };

  const runTrace = () => {
    clearTimers();
    setTracing(true);
    setTraceIdx(0);
    setSelectedLayer(TRACE_SEQUENCE[0].id);

    const stepMs = prefersReducedMotion ? 320 : 600;
    TRACE_SEQUENCE.forEach((step, idx) => {
      if (idx === 0) return;
      const timer = window.setTimeout(() => {
        setTraceIdx(idx);
        setSelectedLayer(step.id);
      }, idx * stepMs);
      timersRef.current.push(timer);
    });

    const endTimer = window.setTimeout(() => {
      setTracing(false);
      setTraceIdx(-1);
    }, TRACE_SEQUENCE.length * stepMs + 480);
    timersRef.current.push(endTimer);
  };

  const activeTraceStep = traceIdx >= 0 ? TRACE_SEQUENCE[traceIdx] : null;
  const info = LAYER_INFO[selectedLayer];
  const isHighlighted = (id: AwsLayerId) => selectedLayer === id;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3.5">
        <div>
          <div className="font-mono-telemetry text-xs font-medium tracking-[0.08em] text-signal uppercase">
            AWS Architecture &amp; Request Flow
          </div>
          <div className="mt-0.5 text-xs text-muted">
            Click any service node or trace a booking request across the IAM boundary
          </div>
        </div>

        <button
          type="button"
          aria-pressed={tracing}
          onClick={runTrace}
          className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] md:min-h-9 ${
            tracing
              ? 'border-signal bg-signal text-void'
              : 'border-signal/60 bg-signal/15 text-bone hover:bg-signal hover:text-void'
          }`}
        >
          <Activity className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>{tracing ? 'Tracing Request…' : 'Trace Request'}</span>
        </button>
      </div>

      <div className="mt-3 overflow-x-auto overscroll-x-contain py-1">
        <svg
          viewBox="0 0 600 234"
          role="group"
          aria-label="Interactive AWS architecture diagram: Client to Route 53 to CloudFront to ECS Containers and RDS PostgreSQL inside Scoped IAM Roles and Policies, with optional WhatsApp webhook"
          className="h-auto w-full min-w-[490px]"
        >
          <defs>
            <marker
              id="aws-dark-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(243,239,230,0.45)" />
            </marker>
            <marker
              id="aws-signal-arrow"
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

          {/* Dashed Scoped IAM Perimeter enclosing AWS services */}
          <rect
            x="108"
            y="16"
            width="480"
            height="204"
            rx="10"
            fill="rgba(255, 77, 28, 0.025)"
            stroke="rgba(243, 239, 230, 0.22)"
            strokeWidth="1.2"
            strokeDasharray="6 4"
          />
          <text x="122" y="36" fontSize="10" fontWeight="600" fill="#9B9890" letterSpacing="0.08em">
            SCOPED IAM ROLES &amp; POLICIES PERIMETER
          </text>

          {/* Connections */}
          <line
            x1="92"
            y1="94"
            x2="118"
            y2="94"
            stroke={traceIdx >= 1 ? '#FF4D1C' : 'rgba(243,239,230,0.3)'}
            strokeWidth={traceIdx >= 1 ? '2' : '1.25'}
            markerEnd={traceIdx >= 1 ? 'url(#aws-signal-arrow)' : 'url(#aws-dark-arrow)'}
          />
          <line
            x1="204"
            y1="94"
            x2="226"
            y2="94"
            stroke={traceIdx >= 2 ? '#FF4D1C' : 'rgba(243,239,230,0.3)'}
            strokeWidth={traceIdx >= 2 ? '2' : '1.25'}
            markerEnd={traceIdx >= 2 ? 'url(#aws-signal-arrow)' : 'url(#aws-dark-arrow)'}
          />
          <line
            x1="318"
            y1="94"
            x2="340"
            y2="94"
            stroke={traceIdx >= 3 ? '#FF4D1C' : 'rgba(243,239,230,0.3)'}
            strokeWidth={traceIdx >= 3 ? '2' : '1.25'}
            markerEnd={traceIdx >= 3 ? 'url(#aws-signal-arrow)' : 'url(#aws-dark-arrow)'}
          />
          <line
            x1="444"
            y1="94"
            x2="470"
            y2="94"
            stroke={traceIdx >= 4 ? '#FF4D1C' : 'rgba(243,239,230,0.3)'}
            strokeWidth={traceIdx >= 4 ? '2' : '1.25'}
            markerStart={traceIdx >= 4 ? 'url(#aws-signal-arrow)' : 'url(#aws-dark-arrow)'}
            markerEnd={traceIdx >= 4 ? 'url(#aws-signal-arrow)' : 'url(#aws-dark-arrow)'}
          />
          <line
            x1="392"
            y1="126"
            x2="392"
            y2="152"
            stroke="rgba(243, 239, 230, 0.28)"
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />

          {/* Primary AWS Nodes */}
          {[
            { id: 'client' as const, x: 14, y: 62, w: 78, h: 64, label: 'Client', sub: 'HTTPS' },
            { id: 'route53' as const, x: 122, y: 62, w: 82, h: 64, label: 'Route 53', sub: 'DNS' },
            { id: 'cloudfront' as const, x: 230, y: 62, w: 88, h: 64, label: 'CloudFront', sub: 'Edge CDN' },
            { id: 'ecs' as const, x: 344, y: 62, w: 98, h: 64, label: 'ECS', sub: 'Docker App' },
            { id: 'rds' as const, x: 474, y: 62, w: 100, h: 64, label: 'RDS', sub: 'PostgreSQL' },
          ].map((node) => {
            const active = isHighlighted(node.id);
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label} (${node.sub})`}
                aria-pressed={active}
                onClick={() => selectLayer(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectLayer(node.id);
                  }
                }}
                className="cursor-pointer"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="8"
                  fill={active ? '#1B1413' : '#0E0E12'}
                  stroke={active ? '#FF4D1C' : 'rgba(243,239,230,0.18)'}
                  strokeWidth={active ? '1.8' : '1.1'}
                />
                <text
                  x={node.x + node.w / 2}
                  y={node.y + 28}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#F3EFE6"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + node.w / 2}
                  y={node.y + 46}
                  textAnchor="middle"
                  fontSize="10"
                  fill={active ? '#FF4D1C' : '#9B9890'}
                >
                  {node.sub}
                </text>
              </g>
            );
          })}

          {/* Understated Next-Milestone Outbound Hook Node */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect WhatsApp Messaging Hook (Next Milestone)"
            aria-pressed={selectedLayer === 'whatsapp'}
            onClick={() => selectLayer('whatsapp')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectLayer('whatsapp');
              }
            }}
            className="cursor-pointer"
          >
            <rect
              x="284"
              y="152"
              width="216"
              height="54"
              rx="8"
              fill={selectedLayer === 'whatsapp' ? '#1B1413' : '#0E0E12'}
              stroke={selectedLayer === 'whatsapp' ? '#FF4D1C' : 'rgba(243, 239, 230, 0.24)'}
              strokeWidth={selectedLayer === 'whatsapp' ? '1.6' : '1.1'}
              strokeDasharray="4 3"
            />
            <text x="392" y="175" textAnchor="middle" fontSize="11" fontWeight="600" fill="#F3EFE6">
              WhatsApp Notification Hook
            </text>
            <text x="392" y="192" textAnchor="middle" fontSize="9.5" fontWeight="500" fill="#9B9890">
              Next Milestone · ECS Worker
            </text>
          </g>

          {/* Animated packet indicator */}
          {activeTraceStep && (
            <motion.circle
              r="5"
              fill="#FF4D1C"
              stroke="#F3EFE6"
              strokeWidth="1.5"
              animate={{ cx: activeTraceStep.x, cy: 62 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.1 }
                  : { type: 'spring', stiffness: 260, damping: 24 }
              }
              style={{ filter: 'drop-shadow(0 0 8px rgba(255, 77, 28, 0.85))' }}
            />
          )}
        </svg>
      </div>
      <p className="font-mono-telemetry mt-1.5 text-center text-xs text-muted sm:hidden">
        Swipe diagram horizontally · Tap any service to inspect
      </p>

      {/* Live readout */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="mt-3 flex items-start gap-2.5 border-t border-[var(--border-hairline)] pt-3 text-xs"
      >
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
        <div className="min-w-0">
          <div className="font-mono-telemetry text-xs font-semibold text-bone">
            {activeTraceStep
              ? `HOP ${traceIdx + 1}/${TRACE_SEQUENCE.length} · ${activeTraceStep.label.toUpperCase()}`
              : info.title}
          </div>
          <p className="mt-0.5 max-w-[58ch] leading-relaxed text-muted">
            {activeTraceStep ? activeTraceStep.note : info.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
