import { useEffect, useRef } from 'react';

interface FieldNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  attention: number;
  phase: number;
  kind: 'dot' | 'ring';
}

interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

export function NeuralFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let nodes: FieldNode[] = [];

    const pointer: PointerState = { x: -9999, y: -9999, active: false };

    const buildNodes = (w: number, h: number): FieldNode[] => {
      const area = w * h;
      const targetCount = w < 640 ? 28 : Math.min(72, Math.max(44, Math.round(area / 21000)));
      const list: FieldNode[] = [];

      // Stratified jittered grid so node distribution feels architectural and balanced
      const cols = Math.max(4, Math.round(Math.sqrt((targetCount * w) / Math.max(h, 1))));
      const rows = Math.max(3, Math.ceil(targetCount / cols));
      const cellW = w / cols;
      const cellH = h / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (list.length >= targetCount) break;
          const jitterX = (Math.random() - 0.5) * cellW * 0.72;
          const jitterY = (Math.random() - 0.5) * cellH * 0.72;
          const x = Math.min(w - 16, Math.max(16, (c + 0.5) * cellW + jitterX));
          const y = Math.min(h - 16, Math.max(16, (r + 0.5) * cellH + jitterY));
          const angle = Math.random() * Math.PI * 2;
          const speed = 0.14 + Math.random() * 0.2;

          list.push({
            baseX: x,
            baseY: y,
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: Math.random() > 0.78 ? 2.1 : 1.35,
            attention: 0,
            phase: Math.random() * Math.PI * 2,
            kind: Math.random() > 0.74 ? 'ring' : 'dot',
          });
        }
      }
      return list;
    };

    const drawFrame = (time: number, animateStep: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const linkRadius = width < 640 ? 140 : 190;
      const linkRadiusSq = linkRadius * linkRadius;
      const attentionRadius = width < 640 ? 175 : 265;
      const attentionRadiusSq = attentionRadius * attentionRadius;

      // Update node positions & cursor attention weights
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (animateStep) {
          n.baseX += n.vx;
          n.baseY += n.vy;

          if (n.baseX < 12 || n.baseX > width - 12) {
            n.vx *= -1;
            n.baseX = Math.max(12, Math.min(width - 12, n.baseX));
          }
          if (n.baseY < 12 || n.baseY > height - 12) {
            n.vy *= -1;
            n.baseY = Math.max(12, Math.min(height - 12, n.baseY));
          }
        }

        let targetX = n.baseX;
        let targetY = n.baseY;
        let targetAttention = 0;

        if (pointer.active && !reducedMotion) {
          const dx = pointer.x - n.baseX;
          const dy = pointer.y - n.baseY;
          const distSq = dx * dx + dy * dy;

          if (distSq < attentionRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const t = 1 - dist / attentionRadius;
            const eased = t * t;
            targetAttention = eased;
            // Smooth gentle pull toward cursor attention vector
            const pull = Math.min(26, eased * 32);
            targetX = n.baseX + (dx / dist) * pull;
            targetY = n.baseY + (dy / dist) * pull;
          }
        }

        if (animateStep) {
          n.x += (targetX - n.x) * 0.09;
          n.y += (targetY - n.y) * 0.09;
          n.attention += (targetAttention - n.attention) * 0.1;
        } else {
          n.x = n.baseX;
          n.y = n.baseY;
          n.attention = 0;
        }
      }

      // 1. Hairline vector connections between neighboring nodes
      ctx.lineWidth = 0.9;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < linkRadiusSq) {
            const dist = Math.sqrt(distSq);
            const proximity = 1 - dist / linkRadius;
            const localAttn = Math.max(a.attention, b.attention);

            if (localAttn > 0.05) {
              // Heated vermilion attention edge
              const alpha = Math.min(0.68, proximity * (0.18 + localAttn * 0.62));
              ctx.strokeStyle = `rgba(255, 77, 28, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.85 + localAttn * 0.85;
            } else {
              // Ambient bone hairline vector
              const alpha = proximity * 0.145;
              ctx.strokeStyle = `rgba(243, 239, 230, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.8;
            }

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 2. Direct cursor-to-node local attention rays
      if (pointer.active && !reducedMotion) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          if (n.attention > 0.08) {
            const alpha = Math.min(0.48, n.attention * 0.52);
            ctx.strokeStyle = `rgba(255, 77, 28, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // 3. Geometric nodes & attended vermilion rings
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const attn = n.attention;
        const breathe = animateStep ? 0.82 + 0.18 * Math.sin(time * 0.0014 + n.phase) : 1;
        const r = n.radius + attn * 1.8;

        if (attn > 0.1) {
          ctx.strokeStyle = `rgba(255, 77, 28, ${(attn * 0.58).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r + 5 + attn * 3, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (n.kind === 'ring' && attn < 0.22) {
          ctx.strokeStyle = `rgba(243, 239, 230, ${(0.36 * breathe).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r + 1.4, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          const fill =
            attn > 0.06
              ? `rgba(255, ${Math.round(77 + (1 - attn) * 162)}, ${Math.round(28 + (1 - attn) * 202)}, ${(0.52 + attn * 0.48).toFixed(3)})`
              : `rgba(243, 239, 230, ${(0.38 * breathe).toFixed(3)})`;
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      stopLoop();
      if (reducedMotion || !isVisible || !isTabVisible) {
        drawFrame(0, false);
        return;
      }

      const tick = (time: number) => {
        drawFrame(time, true);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = buildNodes(width, height);
      startLoop();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      startLoop();
    };

    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(canvas);

    resize();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointercancel', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    document.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointercancel', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      document.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
