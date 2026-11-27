'use client';

import { AlertTriangle, X } from 'lucide-react';
import * as React from 'react';
import { useLanguage } from '@/components/language-provider';

/**
 * A thin banner at the very top of every page showing
 * the medical disclaimer. Can be dismissed for the
 * current session.
 */
export function DisclaimerBar() {
  const { t } = useLanguage();
  const [dismissed, setDismissed] = React.useState(false);

  if (dismissed) return null;

  return (
    <div className="relative z-50 bg-destructive/10 border-b border-destructive/20 px-4 py-2 text-center">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 pr-6">
        <AlertTriangle className="h-4 w-4 shrink-0 text-destructive" />
        <p className="text-xs sm:text-sm text-destructive-foreground/90 font-medium">
          {t('disclaimer.short')}
        </p>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-destructive/60 hover:text-destructive hover:bg-destructive/10 focus-ring"
        aria-label="Dismiss disclaimer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
