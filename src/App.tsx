import { useCallback, useEffect, useRef, useState } from 'react';
import { CANDIDATE_PROFILE } from './data/profile';
import { ALL_PROJECTS, ProjectItem } from './data/projects';
import { useSmoothScroll } from './hooks/useLenis';
import { FilmGrainOverlay } from './components/ui/FilmGrainOverlay';
import { HeroSection } from './components/HeroSection';
import { CvViewerModal } from './components/CvViewerModal';
import { SelectedWorkSection } from './components/work/SelectedWorkSection';
import { ExperienceArsenalSection } from './components/ExperienceArsenalSection';
import { MonumentalFooter } from './components/MonumentalFooter';
import { CaseStudyDrawer } from './components/work/CaseStudyDrawer';
import { FloatingDock } from './components/FloatingDock';
import { StudioToast } from './components/ui/StudioToast';
import { WidgetErrorBoundary } from './components/ui/WidgetErrorBoundary';

function createInitialExpandedProjects(): Record<string, boolean> {
  return Object.fromEntries(ALL_PROJECTS.map((project) => [project.id, true]));
}

export function App() {
  const { scrollToSection } = useSmoothScroll();
  const [emailCopied, setEmailCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cvViewerOpen, setCvViewerOpen] = useState(false);
  const [highlightedProjectId, setHighlightedProjectId] = useState<string | null>(null);
  const [projectsSectionExpanded, setProjectsSectionExpanded] = useState(true);
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>(
    createInitialExpandedProjects,
  );

  const copyTimerRef = useRef<number | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const jumpTimerRef = useRef<number | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const cvReturnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
      if (jumpTimerRef.current !== null) {
        window.clearTimeout(jumpTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CANDIDATE_PROFILE.email);
      } else {
        const input = document.createElement('textarea');
        input.value = CANDIDATE_PROFILE.email;
        input.setAttribute('readonly', '');
        input.style.position = 'absolute';
        input.style.left = '-9999px';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setEmailCopied(true);
      setToastMessage(`Copied ${CANDIDATE_PROFILE.email}`);
    } catch {
      setEmailCopied(true);
      setToastMessage(`Email: ${CANDIDATE_PROFILE.email}`);
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setEmailCopied(false);
      setToastMessage(null);
    }, 2600);
  }, []);

  const handleOpenBreakdown = useCallback(
    (project: ProjectItem, trigger?: HTMLElement | null) => {
      returnFocusRef.current = trigger ?? (document.activeElement as HTMLElement | null);
      setSelectedProject(project);
      setDrawerOpen(true);
    },
    [],
  );

  const handleCloseDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const handleOpenCvViewer = useCallback((trigger: HTMLElement | null) => {
    cvReturnFocusRef.current = trigger ?? (document.activeElement as HTMLElement | null);
    setCvViewerOpen(true);
  }, []);

  const handleCloseCvViewer = useCallback(() => {
    setCvViewerOpen(false);
  }, []);

  const handleToggleProjectsSection = useCallback(() => {
    setProjectsSectionExpanded((prev) => !prev);
  }, []);

  const handleToggleProject = useCallback((projectId: string) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [projectId]: !(prev[projectId] ?? true),
    }));
  }, []);

  const handleSetAllProjectsExpanded = useCallback((expanded: boolean) => {
    setExpandedProjects(Object.fromEntries(ALL_PROJECTS.map((project) => [project.id, expanded])));
    if (expanded) {
      setProjectsSectionExpanded(true);
    }
  }, []);

  const handleNavigate = useCallback(
    (target: string) => {
      if (target === '#projects' && !projectsSectionExpanded) {
        setProjectsSectionExpanded(true);
        window.requestAnimationFrame(() => {
          scrollToSection(target);
        });
        return;
      }
      scrollToSection(target);
    },
    [projectsSectionExpanded, scrollToSection],
  );

  const handleJumpToProject = useCallback(
    (projectId: string) => {
      const wasSectionCollapsed = !projectsSectionExpanded;
      const wasCardCollapsed = !(expandedProjects[projectId] ?? true);

      if (wasSectionCollapsed) {
        setProjectsSectionExpanded(true);
      }
      if (wasCardCollapsed) {
        setExpandedProjects((prev) => ({ ...prev, [projectId]: true }));
      }

      if (jumpTimerRef.current !== null) {
        window.clearTimeout(jumpTimerRef.current);
        jumpTimerRef.current = null;
      }

      if (wasSectionCollapsed || wasCardCollapsed) {
        window.requestAnimationFrame(() => {
          scrollToSection(`#project-${projectId}`);
        });
        if (wasSectionCollapsed) {
          jumpTimerRef.current = window.setTimeout(() => {
            scrollToSection(`#project-${projectId}`);
            jumpTimerRef.current = null;
          }, 260);
        }
      } else {
        scrollToSection(`#project-${projectId}`);
      }

      setHighlightedProjectId(projectId);
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedProjectId(null);
      }, 2200);
    },
    [expandedProjects, projectsSectionExpanded, scrollToSection],
  );

  return (
    <WidgetErrorBoundary variant="page">
      <div className="relative min-h-screen bg-void text-bone">
        <div inert={drawerOpen || cvViewerOpen} aria-hidden={drawerOpen || cvViewerOpen || undefined}>
          <a
            href="#main-content"
            className="fixed top-3 left-4 z-50 -translate-y-[220%] rounded-full bg-signal px-4 py-2 text-xs font-semibold text-void transition-transform duration-150 focus:translate-y-0"
          >
            Skip to main content
          </a>

          <FilmGrainOverlay />

          <main id="main-content">
            <HeroSection
              onCopyEmail={handleCopyEmail}
              emailCopied={emailCopied}
              onNavigate={handleNavigate}
              onOpenCvViewer={handleOpenCvViewer}
            />

            <SelectedWorkSection
              onOpenBreakdown={handleOpenBreakdown}
              highlightedProjectId={highlightedProjectId}
              sectionExpanded={projectsSectionExpanded}
              onToggleSection={handleToggleProjectsSection}
              expandedProjects={expandedProjects}
              onToggleProject={handleToggleProject}
              onSetAllProjectsExpanded={handleSetAllProjectsExpanded}
            />

            <ExperienceArsenalSection onJumpToProject={handleJumpToProject} />
          </main>

          <MonumentalFooter onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />

          <FloatingDock onNavigate={handleNavigate} />
        </div>

        <CaseStudyDrawer
          project={selectedProject}
          isOpen={drawerOpen}
          onClose={handleCloseDrawer}
          returnFocusTo={returnFocusRef.current}
        />

        <CvViewerModal
          isOpen={cvViewerOpen}
          onClose={handleCloseCvViewer}
          returnFocusTo={cvReturnFocusRef.current}
        />

        <StudioToast message={toastMessage} />
      </div>
    </WidgetErrorBoundary>
  );
}

export default App;
