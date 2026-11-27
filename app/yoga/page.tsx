'use client';

import * as React from 'react';
import {
  Flower2,
  Loader2,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Wind,
  PersonStanding,
  Timer,
  Flame,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/components/language-provider';
import { toast } from '@/hooks/use-toast';
import { getProfile, getFindings, markYogaDoneToday } from '@/lib/storage';
import type { YogaPlan, YogaPose, HealthProfile } from '@/lib/types';
import { cn } from '@/lib/utils';

/**
 * Yoga Planner page.
 * Generates safe yoga poses and pranayama based on report findings.
 * Each pose has a countdown timer, steps, benefits, and precautions.
 * "Mark today's yoga as done" saves to the streak tracker.
 */
export default function YogaPage() {
  const { lang } = useLanguage();
  const isHindi = lang === 'hi';

  const [plan, setPlan] = React.useState<YogaPlan | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);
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
        body: JSON.stringify({ feature: 'yoga', findings, profile }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setPlan(data.data as YogaPlan);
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

  function markDone() {
    markYogaDoneToday();
    setDone(true);
    toast({
      title: isHindi ? 'शाबाश! आज का योग पूरा' : 'Well done! Today\'s yoga is done',
      description: isHindi ? 'आपकी स्ट्रीक अपडेट हो गई है।' : 'Your yoga streak has been updated.',
    });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl flex items-center gap-3">
          <Flower2 className="h-8 w-8 text-success" />
          {isHindi ? 'योग योजना' : 'Yoga Planner'}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {isHindi
            ? 'पारंपरिक आसन और प्राणायाम, आपकी रिपोर्ट के अनुसार सुरक्षित मुद्राएं, हर मुद्रा पर टाइमर।'
            : 'Traditional asanas and pranayama with safe pose choices, per-pose timer, and precautions based on your report.'}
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
                ? 'सर्वोत्तम परिणाम के लिए, पहले अपनी रिपोर्ट विश्लेषण करें। या नीचे बटन दबाकर सामान्य योजना बनाएं।'
                : 'For best results, analyze your report first. Or generate a general gentle plan below.'}
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Generate button */}
      <div className="mb-6 flex flex-wrap gap-3">
        <Button onClick={generatePlan} disabled={loading} size="lg" className="gap-2 focus-ring">
          {loading ? (
            <><Loader2 className="h-5 w-5 animate-spin" />{isHindi ? 'योजना बन रही है...' : 'Generating plan...'}</>
          ) : (
            <><Sparkles className="h-5 w-5" />{plan ? (isHindi ? 'नई योजना बनाएं' : 'Generate New Plan') : (isHindi ? 'योजना बनाएं' : 'Generate Plan')}</>
          )}
        </Button>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-4 animate-pulse">
          <div className="h-32 rounded-xl bg-muted" />
          <div className="h-48 rounded-xl bg-muted" />
          <div className="h-48 rounded-xl bg-muted" />
        </div>
      )}

      {/* Plan results */}
      {plan && !loading && (
        <div className="space-y-6 animate-fade-in">
          <h2 className="font-serif text-xl font-semibold">{plan.title}</h2>

          {/* Warm up note */}
          <div className="flex items-start gap-3 rounded-lg border border-accent/30 bg-accent/5 p-4">
            <Flame className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <div>
              <h3 className="text-sm font-semibold">{isHindi ? 'वार्म-अप' : 'Warm Up'}</h3>
              <p className="text-sm text-muted-foreground mt-1">{plan.warmUpNote}</p>
            </div>
          </div>

          {/* Poses */}
          <div className="grid gap-4 lg:grid-cols-2">
            {plan.poses.map((pose, i) => (
              <PoseCard key={i} pose={pose} isHindi={isHindi} />
            ))}
          </div>

          {/* Cool down note */}
          <div className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/5 p-4">
            <Wind className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <h3 className="text-sm font-semibold">{isHindi ? 'कूल-डाउन / शवासन' : 'Cool Down / Savasana'}</h3>
              <p className="text-sm text-muted-foreground mt-1">{plan.coolDownNote}</p>
            </div>
          </div>

          {/* Mark done */}
          <Card className="border-success/30 bg-success/5">
            <CardContent className="flex items-center justify-between p-4">
              <p className="text-sm font-medium">
                {done
                  ? (isHindi ? 'आज का योग पूरा हो गया!' : 'Today\'s yoga is done!')
                  : (isHindi ? 'योग पूरा करने के बाद यहाँ निशान लगाएं' : 'Mark today\'s yoga as complete')}
              </p>
              <Button
                onClick={markDone}
                disabled={done}
                variant={done ? 'secondary' : 'default'}
                className="gap-2 focus-ring"
              >
                <CheckCircle2 className="h-4 w-4" />
                {done ? (isHindi ? 'हो गया' : 'Done') : (isHindi ? 'पूरा चिह्नित करें' : 'Mark Done')}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

/** A single yoga pose card with timer, steps, benefits, and precautions. */
function PoseCard({ pose, isHindi }: { pose: YogaPose; isHindi: boolean }) {
  const [secondsLeft, setSecondsLeft] = React.useState(pose.durationSeconds);
  const [running, setRunning] = React.useState(false);
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  React.useEffect(() => {
    if (running && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            setRunning(false);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, secondsLeft]);

  function reset() {
    setRunning(false);
    setSecondsLeft(pose.durationSeconds);
  }

  const minutes = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const timeStr = `${minutes}:${String(secs).padStart(2, '0')}`;
  const isFinished = secondsLeft === 0;

  const difficultyColors: Record<string, string> = {
    beginner: 'bg-success/15 text-success',
    intermediate: 'bg-warning/15 text-warning-foreground',
    advanced: 'bg-destructive/15 text-destructive',
  };

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
              {pose.type === 'pranayama' ? <Wind className="h-5 w-5" /> : <PersonStanding className="h-5 w-5" />}
            </span>
            <div>
              <CardTitle className="text-base">{pose.name}</CardTitle>
              <p className="text-xs text-muted-foreground italic">{pose.sanskritName}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge variant="secondary" className="text-xs capitalize">{pose.type}</Badge>
            <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium capitalize', difficultyColors[pose.difficulty])}>
              {pose.difficulty}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Timer */}
        <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
          <Timer className="h-5 w-5 text-muted-foreground" />
          <span className={cn('font-mono text-lg font-semibold', isFinished && 'text-success')}>
            {timeStr}
          </span>
          <div className="ml-auto flex gap-1.5">
            <Button
              size="icon"
              variant={running ? 'secondary' : 'default'}
              className="h-8 w-8 focus-ring"
              onClick={() => setRunning(!running)}
              disabled={isFinished}
              aria-label={running ? 'Pause' : 'Play'}
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="h-8 w-8 focus-ring"
              onClick={reset}
              aria-label="Reset timer"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Benefits */}
        <div>
          <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {isHindi ? 'लाभ' : 'Benefits'}
          </h4>
          <ul className="space-y-1">
            {pose.benefits.map((b, i) => (
              <li key={i} className="flex items-start gap-1.5 text-sm">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <div>
          <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {isHindi ? 'चरण' : 'Steps'}
          </h4>
          <ol className="space-y-1.5">
            {pose.steps.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>

        {/* Precautions */}
        {pose.precautions.length > 0 && (
          <div className="rounded-lg border border-warning/30 bg-warning/5 p-3">
            <div className="mb-1.5 flex items-center gap-1.5">
              <AlertTriangle className="h-4 w-4 text-warning" />
              <h4 className="text-xs font-semibold uppercase tracking-wide text-warning-foreground">
                {isHindi ? 'सावधानियां' : 'Precautions'}
              </h4>
            </div>
            <ul className="space-y-1">
              {pose.precautions.map((p, i) => (
                <li key={i} className="text-sm text-muted-foreground">• {p}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
