import { CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface StudioToastProps {
  message: string | null;
}

export function StudioToast({ message }: StudioToastProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] z-50 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12, scale: prefersReducedMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 8, scale: prefersReducedMotion ? 1 : 0.97 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            style={{ backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
            className="flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-[#0E0E12]/92 px-4 py-2.5 text-xs font-medium text-bone shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-emerald-400"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="font-mono-telemetry">{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
