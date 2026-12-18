import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent,
  useCallback,
  useRef,
} from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

type BaseProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxPull?: number;
};

type MagneticAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'> & {
    as?: 'button';
    href?: never;
  };

type MagneticAsAnchor = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'> & {
    as: 'a';
    href: string;
  };

export type MagneticButtonProps = MagneticAsButton | MagneticAsAnchor;

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className = '',
    strength = 0.28,
    maxPull = 10,
    as = 'button',
    ...rest
  } = props;

  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 230, damping: 18, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 230, damping: 18, mass: 0.4 });

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (prefersReducedMotion || event.pointerType !== 'mouse') return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
      const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;
      rawX.set(Math.max(-maxPull, Math.min(maxPull, offsetX)));
      rawY.set(Math.max(-maxPull, Math.min(maxPull, offsetY)));
    },
    [prefersReducedMotion, rawX, rawY, strength, maxPull],
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const sharedMotionProps = {
    style: prefersReducedMotion ? undefined : { x: springX, y: springY },
    whileTap: prefersReducedMotion ? undefined : { scale: 0.97 },
    transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] as const },
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    onPointerCancel: handlePointerLeave,
    onBlur: handlePointerLeave,
  };

  if (as === 'a') {
    const anchorProps = rest as Omit<
      AnchorHTMLAttributes<HTMLAnchorElement>,
      'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'
    >;
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        className={`inline-flex items-center justify-center ${className}`}
        {...sharedMotionProps}
        {...anchorProps}
      >
        {children}
      </motion.a>
    );
  }

  const buttonProps = rest as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'
  >;

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={buttonProps.type ?? 'button'}
      className={`inline-flex items-center justify-center ${className}`}
      {...sharedMotionProps}
      {...buttonProps}
    >
      {children}
    </motion.button>
  );
}
