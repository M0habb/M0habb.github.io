import { useState } from 'react';
import { Database, Layout } from 'lucide-react';
import { handleTablistKeyDown } from '../../hooks/useTablistKeyboard';

type HivepostTab = 'schema' | 'gui';

interface CollectionSpec {
  name: string;
  badge?: string;
  schemaNote: string;
  endpoint: string;
}

const COLLECTIONS: CollectionSpec[] = [
  {
    name: 'users',
    schemaNote:
      'Accounts with Argon2 password hashing (select: false), karma counters, and refresh-token rotation.',
    endpoint: 'POST /api/auth/refresh',
  },
  {
    name: 'communities',
    schemaNote: 'Topic hives (/h/:name) with creator ownership and moderator role metadata.',
    endpoint: 'GET /api/communities',
  },
  {
    name: 'memberships',
    schemaNote: 'User-to-community join records separating standard members from moderators.',
    endpoint: 'POST /api/communities/:id/join',
  },
  {
    name: 'posts',
    schemaNote:
      'Authored end-to-end: create, edit, delete, moderator removal, Zod schemas, and cursor-paginated feeds.',
    endpoint: 'GET /api/posts?cursor=…',
  },
  {
    name: 'comments',
    schemaNote: 'Self-referencing nested comment threads (depth 0–10) with Zod validation & search.',
    endpoint: 'POST /api/posts/:id/comments',
  },
  {
    name: 'votes',
    badge: 'unique index',
    schemaNote:
      'Compound unique (user, target) index with E11000 duplicate-key retry tested under parallel vote bursts.',
    endpoint: 'PUT /api/votes',
  },
];

const GUI_VIEWS = [
  { route: '/ · /popular · /saved', label: 'Feeds & Hot/New/Top Sort + Skeletons' },
  { route: '/h/:communityName', label: 'Community Page & Moderator Controls' },
  { route: '/post/:postId', label: 'Post Detail & Depth-10 Nested Comment Tree' },
  { route: '/u/:username', label: 'User Profile, Karma & EditProfileModal' },
  { route: '/explore · /search', label: 'Hive Discovery & Full-Text Search' },
  { route: '/submit · /login · /settings', label: 'Composer, Auth & User Preferences' },
];

export function HivepostSchemaWidget() {
  const [tab, setTab] = useState<HivepostTab>('schema');
  const [selectedName, setSelectedName] = useState<string>('votes');
  const active = COLLECTIONS.find((c) => c.name === selectedName) ?? COLLECTIONS[5];
  const hivepostTabIds: readonly HivepostTab[] = ['schema', 'gui'];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div
          role="tablist"
          aria-label="Hivepost architecture view"
          className="inline-flex rounded-full border border-[var(--border-hairline)] bg-surface p-0.5"
        >
          <button
            id="hivepost-tab-schema"
            role="tab"
            type="button"
            aria-selected={tab === 'schema'}
            aria-controls="hivepost-panel-schema"
            tabIndex={tab === 'schema' ? 0 : -1}
            onClick={() => setTab('schema')}
            onKeyDown={(e) => handleTablistKeyDown(e, hivepostTabIds, 0, setTab, 'hivepost')}
            className={`font-mono-telemetry inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-150 md:min-h-9 ${
              tab === 'schema' ? 'bg-elevated text-bone' : 'text-muted hover:text-bone'
            }`}
          >
            <Database className="h-3 w-3 text-signal" strokeWidth={1.75} aria-hidden="true" />
            <span>API &amp; Schema (6)</span>
          </button>

          <button
            id="hivepost-tab-gui"
            role="tab"
            type="button"
            aria-selected={tab === 'gui'}
            aria-controls="hivepost-panel-gui"
            tabIndex={tab === 'gui' ? 0 : -1}
            onClick={() => setTab('gui')}
            onKeyDown={(e) => handleTablistKeyDown(e, hivepostTabIds, 1, setTab, 'hivepost')}
            className={`font-mono-telemetry inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-150 md:min-h-9 ${
              tab === 'gui' ? 'bg-elevated text-bone' : 'text-muted hover:text-bone'
            }`}
          >
            <Layout className="h-3 w-3 text-signal" strokeWidth={1.75} aria-hidden="true" />
            <span>React GUI (10 Views)</span>
          </button>
        </div>

        <span className="font-mono-telemetry text-xs text-muted">MERN · OpenAPI 3</span>
      </div>

      {tab === 'schema' ? (
        <div role="tabpanel" id="hivepost-panel-schema" aria-labelledby="hivepost-tab-schema">
          <div className="flex flex-wrap gap-1.5">
            {COLLECTIONS.map((col) => {
              const isSelected = selectedName === col.name;
              return (
                <button
                  key={col.name}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedName(col.name)}
                  className={`font-mono-telemetry inline-flex min-h-11 cursor-pointer items-center rounded-[8px] border px-3 py-2 text-xs transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] md:min-h-9 md:py-1.5 ${
                    isSelected
                      ? 'border-signal/65 bg-signal/14 text-bone'
                      : 'border-[var(--border-hairline)] bg-surface text-muted hover:text-bone'
                  }`}
                >
                  <span>{col.name}</span>
                  {col.badge && (
                    <span className="ml-1.5 text-xs text-signal">[{col.badge}]</span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            role="status"
            aria-live="polite"
            className="mt-3 border-t border-[var(--border-hairline)] pt-3 text-xs"
          >
            <div className="font-mono-telemetry text-xs font-medium text-signal">
              {active.endpoint}
            </div>
            <p className="mt-1 max-w-[54ch] leading-relaxed text-bone/80">{active.schemaNote}</p>
          </div>
        </div>
      ) : (
        <div role="tabpanel" id="hivepost-panel-gui" aria-labelledby="hivepost-tab-gui">
          <ul className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] pt-1">
            {GUI_VIEWS.map((view) => (
              <li key={view.route} className="py-2 text-xs">
                <div className="font-mono-telemetry text-xs font-medium text-signal">
                  {view.route}
                </div>
                <div className="mt-0.5 text-bone/85">{view.label}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
