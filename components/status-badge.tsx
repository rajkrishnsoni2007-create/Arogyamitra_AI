'use client';

import { cn } from '@/lib/utils';
import type { LabResult, AttentionCard } from '@/lib/types';

/**
 * Maps a lab result status to a colour and a word label.
 * Status is shown by WORD as well as colour (accessibility).
 */
const statusStyles: Record<LabResult['status'], { bg: string; text: string; label: string; dot: string }> = {
  normal: { bg: 'bg-success/15', text: 'text-success', label: 'Normal', dot: 'bg-success' },
  borderline: { bg: 'bg-warning/15', text: 'text-warning-foreground', label: 'Borderline', dot: 'bg-warning' },
  high: { bg: 'bg-destructive/15', text: 'text-destructive', label: 'High', dot: 'bg-destructive' },
  low: { bg: 'bg-destructive/15', text: 'text-destructive', label: 'Low', dot: 'bg-destructive' },
};

export function StatusBadge({ status }: { status: LabResult['status'] }) {
  const s = statusStyles[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
        s.bg,
        s.text
      )}
    >
      <span className={cn('h-2 w-2 rounded-full', s.dot)} />
      {s.label}
    </span>
  );
}

const severityStyles: Record<AttentionCard['severity'], { border: string; bg: string; text: string; label: string }> = {
  info: { border: 'border-primary/30', bg: 'bg-primary/5', text: 'text-primary', label: 'Info' },
  moderate: { border: 'border-warning/40', bg: 'bg-warning/10', text: 'text-warning-foreground', label: 'Needs attention' },
  urgent: { border: 'border-destructive/50', bg: 'bg-destructive/10', text: 'text-destructive', label: 'Urgent' },
};

export function SeverityBadge({ severity }: { severity: AttentionCard['severity'] }) {
  const s = severityStyles[severity];
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold', s.border, s.bg, s.text)}>
      {s.label}
    </span>
  );
}
