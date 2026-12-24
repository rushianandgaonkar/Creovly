'use client';

import type { ReactNode } from 'react';
import { useI18n } from '@/lib/i18n';

interface ToolWorkspaceLayoutProps {
  workspace: ReactNode;
  results: ReactNode;
  preview?: boolean;
}

/** The bench: controls on the left, live output on the right, one frame around both. */
export default function ToolWorkspaceLayout({ workspace, results, preview = false }: ToolWorkspaceLayoutProps) {
  const { t } = useI18n();
  const shell = t.tools.shell;

  return (
    <div className="bench">
      <section className="bench-pane" aria-labelledby="workspace-heading">
        <h2 id="workspace-heading" className="mb-5 text-lg font-bold text-[var(--text-ink)]">{shell.workbenchControls}</h2>
        <div className="space-y-6">{workspace}</div>
      </section>

      <section className="bench-pane" aria-labelledby="results-heading">
        <div className="bench-results">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 id="results-heading" className="text-lg font-bold text-[var(--text-ink)]">{preview ? shell.sampleResults : shell.outputInspection}</h2>
            {preview && <span className="text-sm text-[var(--text-muted)]">{shell.previewMode}</span>}
          </div>
          <div className="space-y-5">{results}</div>
        </div>
      </section>
    </div>
  );
}
