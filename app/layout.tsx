import './globals.css';
import type { Metadata } from 'next';
import { Fraunces, Source_Sans_3 } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/components/language-provider';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ChatbotWidget } from '@/components/chatbot-widget';
import { DisclaimerBar } from '@/components/disclaimer-bar';
import { Toaster } from '@/components/ui/toaster';

// Fraunces: warm serif for headings
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

// Source Sans 3: clean sans-serif for body text
const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AarogyaMitra AI — Understand Your Lab Report, Build Your Wellness Routine',
  description:
    'Upload your lab report, get a plain-language explanation, abnormal findings, and personalized diet, yoga, and Ayurvedic guidance powered by AI.',
  keywords: ['lab report', 'Ayurveda', 'diet planner', 'yoga planner', 'health AI'],
  openGraph: {
    title: 'AarogyaMitra AI',
    description: 'From lab report to wellness routine — in plain language.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fraunces.variable} ${sourceSans.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <div className="relative flex min-h-screen flex-col bg-pattern">
              <DisclaimerBar />
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
            <ChatbotWidget />
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
