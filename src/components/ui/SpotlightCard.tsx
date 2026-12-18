import { type HTMLAttributes, type PointerEvent, useCallback, useRef } from 'react';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SpotlightCard({
  children,
  className = '',
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  onPointerCancel,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const node = cardRef.current;
      if (node && event.pointerType === 'mouse') {
        const rect = node.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        node.style.setProperty('--x', `${x}px`);
        node.style.setProperty('--y', `${y}px`);
      }
      onPointerMove?.(event);
    },
    [onPointerMove],
  );

  const handlePointerEnter = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const node = cardRef.current;
      if (node && event.pointerType === 'mouse') {
        node.setAttribute('data-hover', 'true');
      }
      onPointerEnter?.(event);
    },
    [onPointerEnter],
  );

  const handlePointerLeave = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const node = cardRef.current;
      if (node) {
        node.removeAttribute('data-hover');
      }
      onPointerLeave?.(event);
    },
    [onPointerLeave],
  );

  const handlePointerCancel = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const node = cardRef.current;
      if (node) {
        node.removeAttribute('data-hover');
      }
      onPointerCancel?.(event);
    },
    [onPointerCancel],
  );

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerCancel}
      className={`spotlight-card ${className}`}
      {...rest}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
