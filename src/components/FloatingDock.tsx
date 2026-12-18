import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export type DockSectionId = 'projects' | 'experience' | 'skills' | 'contact';

interface DockItem {
  id: DockSectionId;
  label: string;
}

const DOCK_ITEMS: DockItem[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

interface FloatingDockProps {
  onNavigate: (selector: string) => void;
}

export function FloatingDock({ onNavigate }: FloatingDockProps) {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<DockSectionId>('projects');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateVisibility = () => {
      const hero = document.getElementById('hero');
      const heroHeight = hero ? hero.offsetHeight : window.innerHeight;
      setVisible(window.scrollY > heroHeight * 0.45);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      // Ensure Contact activates reliably at page bottom even on tall displays
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveId('contact');
        return;
      }

      const probeY = window.innerHeight * 0.38;
      let current: DockSectionId = 'projects';

      for (const item of DOCK_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Floating section navigation"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18, scale: prefersReducedMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 14, scale: prefersReducedMotion ? 1 : 0.97 }}
          transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] left-1/2 z-40 max-w-[calc(100vw-16px)] -translate-x-1/2"
        >
          <div
            style={{ backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' }}
            className="flex items-center gap-0.5 rounded-full border border-[rgba(243,239,230,0.14)] bg-[#0E0E12]/85 p-1.5 shadow-[0_16px_48px_rgba(0,0,0,0.68)] sm:gap-1"
          >
            {DOCK_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    setActiveId(item.id);
                    onNavigate(`#${item.id}`);
                  }}
                  className={`relative inline-flex min-h-11 items-center justify-center rounded-full px-2.5 py-1.5 text-xs font-medium tracking-[-0.01em] transition-[color,transform] duration-150 active:scale-[0.97] sm:px-4 md:min-h-10 ${
                    isActive ? 'text-bone' : 'text-muted hover:text-bone'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="floating-dock-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.12 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full border border-[rgba(243,239,230,0.16)] bg-elevated"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-signal"
                      />
                    )}
                    <span>{item.label}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
