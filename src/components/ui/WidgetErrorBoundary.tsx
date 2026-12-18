import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, ArrowUpRight, FileText, Mail, RotateCw } from 'lucide-react';
import { CANDIDATE_PROFILE } from '../../data/profile';

interface WidgetErrorBoundaryProps {
  children: ReactNode;
  variant?: 'page' | 'widget';
  name?: string;
  fallbackUrl?: string;
  fallbackLabel?: string;
}

interface WidgetErrorBoundaryState {
  hasError: boolean;
}

export class WidgetErrorBoundary extends Component<
  WidgetErrorBoundaryProps,
  WidgetErrorBoundaryState
> {
  state: WidgetErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WidgetErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error state is handled gracefully by the fallback UI without taking down sibling sections.
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { variant = 'widget', name, fallbackUrl, fallbackLabel } = this.props;

    if (variant === 'page') {
      return (
        <div
          role="alert"
          className="flex min-h-screen flex-col items-center justify-center bg-void px-6 py-16 text-center text-bone"
        >
          <div className="w-full max-w-lg rounded-[16px] border border-[var(--border-hairline)] bg-surface p-8">
            <AlertTriangle
              className="mx-auto h-7 w-7 text-signal"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <h1 className="font-display mt-4 text-2xl font-bold text-bone">
              {CANDIDATE_PROFILE.name}
            </h1>
            <p className="mt-2 text-sm text-muted">
              Something interrupted this interactive view. You can reload the page or open my resume
              and profiles directly below.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-void transition-colors hover:bg-signal-hover"
              >
                <RotateCw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Reload Page</span>
              </button>
              <a
                href={CANDIDATE_PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-bone/18 bg-elevated px-5 py-2.5 text-sm font-medium text-bone hover:border-signal/60"
              >
                <FileText className="h-4 w-4 text-signal" strokeWidth={1.75} aria-hidden="true" />
                <span>Resume (PDF)</span>
              </a>
              <a
                href={`mailto:${CANDIDATE_PROFILE.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-bone/18 bg-elevated px-4 py-2.5 text-xs font-medium text-bone hover:border-signal/60"
              >
                <Mail className="h-3.5 w-3.5 text-signal" strokeWidth={1.75} aria-hidden="true" />
                <span>{CANDIDATE_PROFILE.email}</span>
              </a>
            </div>
            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted">
              <a
                href={CANDIDATE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 hover:text-bone"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              </a>
              <a
                href={CANDIDATE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 hover:text-bone"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        role="alert"
        className="flex flex-col items-start gap-3 rounded-[14px] border border-[var(--border-hairline)] bg-[#08080C] p-5 text-sm"
      >
        <div className="flex items-center gap-2 text-bone">
          <AlertTriangle className="h-4 w-4 shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-semibold">
            {name ? `${name} could not render` : 'Interactive demo unavailable'}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-muted">
          An unexpected error interrupted this interactive widget. The rest of the portfolio remains
          available.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-bone/18 bg-elevated px-4 py-2 text-xs font-medium text-bone transition-colors hover:border-signal/60 md:min-h-9"
          >
            <RotateCw className="h-3.5 w-3.5 text-signal" strokeWidth={1.75} aria-hidden="true" />
            <span>Try again</span>
          </button>
          {fallbackUrl && (
            <a
              href={fallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-signal px-4 py-2 text-xs font-semibold text-void transition-colors hover:bg-signal-hover md:min-h-9"
            >
              <span>{fallbackLabel ?? 'Open Source / Live Link'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    );
  }
}
