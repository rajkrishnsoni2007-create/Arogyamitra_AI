'use client';

import Link from 'next/link';
import { Leaf, Heart } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

/**
 * Footer with links, disclaimer reminder, and credits.
 * Appears on every page.
 */
export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border/60 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Leaf className="h-4 w-4" />
              </span>
              <span className="font-serif text-base font-semibold">
                AarogyaMitra<span className="text-accent"> AI</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              From lab report to wellness routine — in plain language. Built for patients, caregivers, and students.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/analyzer" className="hover:text-primary focus-ring rounded">{t('nav.analyzer')}</Link></li>
              <li><Link href="/diet" className="hover:text-primary focus-ring rounded">{t('nav.diet')}</Link></li>
              <li><Link href="/yoga" className="hover:text-primary focus-ring rounded">{t('nav.yoga')}</Link></li>
              <li><Link href="/ayurveda" className="hover:text-primary focus-ring rounded">{t('nav.ayurveda')}</Link></li>
              <li><Link href="/tools" className="hover:text-primary focus-ring rounded">{t('nav.tools')}</Link></li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Important
            </h3>
            <p className="text-sm text-muted-foreground">
              AarogyaMitra AI is an educational tool. It does not diagnose, prescribe, or replace professional medical advice. Always consult your doctor before making health decisions.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>Built with care for a Prompt Engineering course project.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3 w-3 fill-destructive text-destructive" /> using Next.js &amp; Gemini AI
          </p>
        </div>
      </div>
    </footer>
  );
}
