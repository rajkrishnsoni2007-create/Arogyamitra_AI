'use client';

import * as React from 'react';
import {
  UtensilsCrossed,
  Loader2,
  Sparkles,
  Printer,
  CalendarDays,
  Droplet,
  Sun,
  Moon,
  Coffee,
  Apple,
  Soup,
  Cookie,
  ChefHat,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/components/language-provider';
import { toast } from '@/hooks/use-toast';
import { getProfile, getFindings } from '@/lib/storage';
import type { DietPlan, Meal, HealthProfile } from '@/lib/types';

/**
 * Diet Planner page.
 * Generates a 7-day meal plan using the AI, based on the
 * user's report findings, diet type, allergies, and goals.
 * Browsable day by day; printing shows the whole week.
 */
export default function DietPage() {
  const { lang } = useLanguage();
  const isHindi = lang === 'hi';

  const [plan, setPlan] = React.useState<DietPlan | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [activeDay, setActiveDay] = React.useState('0');
  const [findings, setFindings] = React.useState('');

  React.useEffect(() => {
    setFindings(getFindings());
  }, []);

  async function generatePlan() {
    setLoading(true);
    setPlan(null);
    try {
      const profile: HealthProfile | null = getProfile();
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feature: 'diet', findings, profile }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setPlan(data.data as DietPlan);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.';
      toast({ title: isHindi ? 'योजना नहीं बनी' : 'Plan generation failed', description: msg, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  }

  // Auto-generate if findings exist
  React.useEffect(() => {
    if (findings && !plan && !loading) {
      generatePlan();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [findings]);

  const mealIcons: Record<string, typeof Coffee> = {
    'Early Morning': Sun,
    Breakfast: Coffee,
    'Mid-Morning': Apple,
    Lunch: Soup,
    'Evening Snack': Cookie,
    Dinner: ChefHat,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl flex items-center gap-3">
          <UtensilsCrossed className="h-8 w-8 text-accent" />
          {isHindi ? 'आहार योजना' : 'Diet Planner'}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {isHindi
            ? '7-दिन की आहार योजना, आपकी रिपोर्ट के निष्कर्षों, आहार प्रकार, एलर्जी और लक्ष्य के अनुसार।'
            : 'A 7-day meal plan based on your report findings, diet type, allergies, and goals.'}
        </p>
      </div>

      {/* Findings context */}
      {findings ? (
        <Card className="mb-6 border-primary/30 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              {isHindi ? 'रिपोर्ट से निष्कर्ष' : 'Findings from Your Report'}
            </CardTitle>
            <CardDescription className="text-xs">{findings}</CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <Card className="mb-6 border-muted bg-muted/30">
          <CardHeader>
            <CardDescription>
              {isHindi
                ? 'सर्वोत्तम परिणाम के लिए, पहले अपनी रिपोर्ट विश्लेषण करें और निष्कर्ष यहाँ भेजें। या नीचे बटन दबाकर सामान्य योजना बनाएं।'
                : 'For best results, analyze your report first and send findings here. Or generate a general plan below.'}
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Generate button */}
      <div className="mb-6 flex gap-3 no-print">
        <Button onClick={generatePlan} disabled={loading} size="lg" className="gap-2 focus-ring">
          {loading ? (
            <><Loader2 className="h-5 w-5 animate-spin" />{isHindi ? 'योजना बन रही है...' : 'Generating plan...'}</>
          ) : (
            <><Sparkles className="h-5 w-5" />{plan ? (isHindi ? 'नई योजना बनाएं' : 'Generate New Plan') : (isHindi ? 'योजना बनाएं' : 'Generate Plan')}</>
          )}
        </Button>
        {plan && (
          <Button variant="outline" onClick={() => window.print()} className="gap-2 focus-ring">
            <Printer className="h-4 w-4" />
            {isHindi ? 'पूरा सप्ताह प्रिंट करें' : 'Print Full Week'}
          </Button>
        )}
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-4 animate-pulse">
          <div className="h-12 rounded-lg bg-muted" />
          <div className="h-64 rounded-xl bg-muted" />
        </div>
      )}

      {/* Plan results */}
      {plan && !loading && (
        <div className="space-y-6 animate-fade-in">
          {/* Title */}
          <h2 className="font-serif text-xl font-semibold">{plan.title}</h2>

          {/* General tips */}
          {plan.generalTips.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{isHindi ? 'सामान्य सुझाव' : 'General Tips'}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {plan.generalTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Day tabs (scrollable on mobile) */}
          <div className="no-print">
            <Tabs value={activeDay} onValueChange={setActiveDay}>
              <div className="overflow-x-auto pb-2">
                <TabsList className="inline-flex w-max">
                  {plan.days.map((day, i) => (
                    <TabsTrigger key={i} value={String(i)} className="gap-1.5 text-xs sm:text-sm">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {day.day}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              {plan.days.map((day, i) => (
                <TabsContent key={i} value={String(i)}>
                  <DayCard day={day} isHindi={isHindi} mealIcons={mealIcons} />
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Print version — all days visible */}
          <div className="hidden print:block">
            {plan.days.map((day, i) => (
              <div key={i} className="mb-6 print-break">
                <DayCard day={day} isHindi={isHindi} mealIcons={mealIcons} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** One day's meal plan as a card with meal sub-cards. */
function DayCard({
  day,
  isHindi,
  mealIcons,
}: {
  day: DietPlan['days'][number];
  isHindi: boolean;
  mealIcons: Record<string, typeof Coffee>;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{day.day}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          {day.meals.map((meal: Meal, i) => {
            const Icon = mealIcons[meal.name] || UtensilsCrossed;
            return (
              <div key={i} className="rounded-lg border bg-card p-4 transition-colors hover:border-primary/30">
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold">{meal.name}</h4>
                    <span className="text-xs text-muted-foreground">{meal.calories}</span>
                  </div>
                </div>
                <ul className="mb-2 space-y-1">
                  {meal.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-1.5 text-sm text-muted-foreground">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                {meal.notes && (
                  <p className="text-xs italic text-muted-foreground border-t pt-2">{meal.notes}</p>
                )}
              </div>
            );
          })}
        </div>
        {day.hydrationTip && (
          <div className="flex items-start gap-2 rounded-lg bg-primary/5 p-3 text-sm">
            <Droplet className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span><strong>{isHindi ? 'जल सुझाव: ' : 'Hydration: '}</strong>{day.hydrationTip}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
