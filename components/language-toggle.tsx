'use client';

import { Button } from '@/components/ui/button';
import { Languages } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

/**
 * A button that toggles between English and Hindi.
 * Shows the opposite language name so the user knows
 * what will happen when they click.
 */
export function LanguageToggle() {
  const { lang, toggle } = useLanguage();

  return (
    <Button
      variant="ghost"
      size="sm"
      className="gap-1.5 focus-ring"
      onClick={toggle}
      aria-label="Toggle language between English and Hindi"
    >
      <Languages className="h-4 w-4" />
      <span className="text-sm font-medium">{lang === 'en' ? 'हिं' : 'EN'}</span>
    </Button>
  );
}
