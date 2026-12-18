import { type ReactNode, useEffect, useState } from 'react';

interface CollapsibleBodyProps {
  id: string;
  isOpen: boolean;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Interruptible CSS Grid row disclosure wrapper.
 * - Uses 0fr <-> 1fr grid-template-rows + opacity transition (no JS height measurement).
 * - Asymmetric timing: 240ms ease-out enter, 180ms ease-out exit; instant under reduced motion.
 * - Switches inner container to overflow-visible once settled open so descendant position:sticky works.
 * - Marks collapsed content inert + aria-hidden so keyboard focus and AT never enter hidden controls.
 */
export function CollapsibleBody({
  id,
  isOpen,
  children,
  className = '',
  innerClassName = '',
}: CollapsibleBodyProps) {
  const [allowOverflow, setAllowOverflow] = useState(isOpen);

  useEffect(() => {
    if (!isOpen) {
      setAllowOverflow(false);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setAllowOverflow(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setAllowOverflow(true);
    }, 260);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  return (
    <div
      id={id}
      inert={!isOpen}
      aria-hidden={!isOpen || undefined}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && event.propertyName === 'grid-template-rows') {
          if (isOpen) {
            setAllowOverflow(true);
          }
        }
      }}
      className={`grid transition-[grid-template-rows,opacity] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
        isOpen
          ? 'grid-rows-[1fr] opacity-100 duration-[240ms]'
          : 'pointer-events-none grid-rows-[0fr] opacity-0 duration-[180ms]'
      } ${className}`}
    >
      <div
        className={`min-h-0 ${allowOverflow && isOpen ? 'overflow-visible' : 'overflow-hidden'} ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
