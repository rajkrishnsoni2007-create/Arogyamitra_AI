'use client';

import * as React from 'react';
import {
  Calculator,
  Droplets,
  Flame,
  UserCircle,
  Save,
  Check,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/components/language-provider';
import { toast } from '@/hooks/use-toast';
import {
  getProfile,
  saveProfile,
  getWater,
  setWater,
  getStreak,
  markYogaDoneToday,
  undoYogaToday,
  getCurrentStreak,
  emptyProfile,
} from '@/lib/storage';
import type { HealthProfile } from '@/lib/types';
import { cn } from '@/lib/utils';

/**
 * Tools page — BMI gauge, water tracker, yoga streak chart,
 * and a health profile that pre-fills forms across the app.
 * All data is stored in the browser's localStorage.
 */
export default function ToolsPage() {
  const { t, lang } = useLanguage();
  const isHindi = lang === 'hi';

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl">{t('tools.title')}</h1>
        <p className="mt-2 text-muted-foreground">
          {isHindi
            ? 'BMI गेज, जल ट्रैकर, योग स्ट्रीक, और स्वास्थ्य प्रोफ़ाइल — सब आपके ब्राउज़र में संग्रहीत।'
            : 'BMI gauge, water tracker, yoga streak, and health profile — all stored in your browser.'}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <BmiGauge isHindi={isHindi} />
        <WaterTracker isHindi={isHindi} />
        <YogaStreak isHindi={isHindi} />
        <HealthProfileEditor isHindi={isHindi} />
      </div>
    </div>
  );
}

// ---------- BMI Gauge ----------

function BmiGauge({ isHindi }: { isHindi: boolean }) {
  const [height, setHeight] = React.useState('');
  const [weight, setWeight] = React.useState('');
  const [bmi, setBmi] = React.useState<number | null>(null);

  // Load saved profile values on mount
  React.useEffect(() => {
    const p = getProfile();
    if (p.heightCm) setHeight(p.heightCm);
    if (p.weightKg) setWeight(p.weightKg);
    if (p.heightCm && p.weightKg) {
      setBmi(calcBmi(p.heightCm, p.weightKg));
    }
  }, []);

  function calcBmi(h: string, w: string): number | null {
    const hNum = parseFloat(h);
    const wNum = parseFloat(w);
    if (!hNum || !wNum || hNum <= 0) return null;
    const hM = hNum / 100;
    return Math.round((wNum / (hM * hM)) * 10) / 10;
  }

  function calculate() {
    const result = calcBmi(height, weight);
    setBmi(result);
    if (result === null) {
      toast({ title: isHindi ? 'अमान्य इनपुट' : 'Invalid input', description: isHindi ? 'ऊंचाई और वज़न दर्ज करें।' : 'Please enter height and weight.', variant: 'destructive' });
    }
  }

  const category = bmi !== null ? getBmiCategory(bmi) : null;

  // Gauge fill: map BMI 15-35 to 0-100%
  const gaugePct = bmi !== null ? Math.min(100, Math.max(0, ((bmi - 15) / 20) * 100)) : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Calculator className="h-5 w-5 text-primary" />
          {isHindi ? 'BMI गेज' : 'BMI Gauge'}
        </CardTitle>
        <CardDescription>{isHindi ? 'शरीर द्रव्यमान सूचकांक' : 'Body Mass Index'}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label className="text-xs">{isHindi ? 'ऊंचाई (सेमी)' : 'Height (cm)'}</Label>
            <Input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="170"
              className="mt-1 focus-ring"
            />
          </div>
          <div>
            <Label className="text-xs">{isHindi ? 'वज़न (किग्रा)' : 'Weight (kg)'}</Label>
            <Input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="65"
              className="mt-1 focus-ring"
            />
          </div>
        </div>
        <Button onClick={calculate} className="w-full gap-2 focus-ring" size="sm">
          <Calculator className="h-4 w-4" />
          {isHindi ? 'गणना करें' : 'Calculate'}
        </Button>

        {bmi !== null && category && (
          <div className="space-y-3 animate-fade-in">
            <div className="text-center">
              <span className="font-serif text-4xl font-bold">{bmi}</span>
              <span className="text-sm text-muted-foreground ml-1">kg/m²</span>
            </div>
            {/* Gauge bar */}
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-success via-warning to-destructive">
              <div
                className="absolute top-0 h-5 w-1 -translate-x-1/2 rounded-full bg-foreground shadow-md transition-all"
                style={{ left: `${gaugePct}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>15</span>
              <span>18.5</span>
              <span>25</span>
              <span>30</span>
              <span>35</span>
            </div>
            <div className={cn('rounded-lg p-3 text-center text-sm font-medium', category.bg, category.text)}>
              {category.label}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function getBmiCategory(bmi: number) {
  if (bmi < 18.5) return { label: 'Underweight', bg: 'bg-warning/15', text: 'text-warning-foreground' };
  if (bmi < 25) return { label: 'Normal', bg: 'bg-success/15', text: 'text-success' };
  if (bmi < 30) return { label: 'Overweight', bg: 'bg-warning/15', text: 'text-warning-foreground' };
  return { label: 'Obese', bg: 'bg-destructive/15', text: 'text-destructive' };
}

// ---------- Water Tracker ----------

function WaterTracker({ isHindi }: { isHindi: boolean }) {
  const [glasses, setGlasses] = React.useState(0);
  const goal = 8;

  React.useEffect(() => {
    setGlasses(getWater().glasses);
  }, []);

  function toggleGlass(idx: number) {
    // Clicking glass N sets count to N+1 if currently less, or N if currently more
    const newCount = glasses === idx + 1 ? idx : idx + 1;
    setGlasses(newCount);
    setWater(newCount);
  }

  const pct = (glasses / goal) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Droplets className="h-5 w-5 text-primary" />
          {isHindi ? 'जल ट्रैकर' : 'Water Tracker'}
        </CardTitle>
        <CardDescription>
          {isHindi ? `आज का लक्ष्य: ${goal} गिलास` : `Today's goal: ${goal} glasses`}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Glasses */}
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {Array.from({ length: goal }).map((_, i) => (
            <button
              key={i}
              onClick={() => toggleGlass(i)}
              className={cn(
                'flex aspect-square items-center justify-center rounded-xl border-2 transition-all focus-ring',
                i < glasses
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-muted/30 hover:bg-muted'
              )}
              aria-label={`Glass ${i + 1} — ${i < glasses ? 'filled' : 'empty'}`}
            >
              <Droplets
                className={cn(
                  'h-6 w-6 transition-colors',
                  i < glasses ? 'fill-primary text-primary' : 'text-muted-foreground/40'
                )}
              />
            </button>
          ))}
        </div>

        {/* Progress */}
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{glasses} / {goal} {isHindi ? 'गिलास' : 'glasses'}</span>
            <span className="font-medium text-primary">{Math.round(pct)}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {glasses >= goal && (
          <div className="rounded-lg bg-success/10 p-2 text-center text-sm font-medium text-success">
            {isHindi ? 'शाबाश! आज का जल लक्ष्य पूरा!' : 'Well done! Daily water goal reached!'}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ---------- Yoga Streak ----------

function YogaStreak({ isHindi }: { isHindi: boolean }) {
  const [streak, setStreak] = React.useState(0);
  const [dates, setDates] = React.useState<string[]>([]);

  React.useEffect(() => {
    setStreak(getCurrentStreak());
    setDates(getStreak().dates);
  }, []);

  function handleMarkDone() {
    markYogaDoneToday();
    setStreak(getCurrentStreak());
    setDates(getStreak().dates);
  }

  function handleUndo() {
    undoYogaToday();
    setStreak(getCurrentStreak());
    setDates(getStreak().dates);
  }

  // Build last 7 days for the chart
  const last7 = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().slice(0, 10);
    const done = dates.includes(dateStr);
    const dayLabel = d.toLocaleDateString('en', { weekday: 'short' });
    return { dayLabel, done, dateStr };
  });

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayDone = dates.includes(todayStr);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Flame className="h-5 w-5 text-accent" />
          {isHindi ? 'योग स्ट्रीक' : 'Yoga Streak'}
        </CardTitle>
        <CardDescription>
          {isHindi ? 'पिछले 7 दिन' : 'Last 7 days'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Streak number */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2">
            <Flame className={cn('h-8 w-8', streak > 0 ? 'fill-accent text-accent' : 'text-muted-foreground/40')} />
            <span className="font-serif text-4xl font-bold">{streak}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {streak === 0
              ? (isHindi ? 'दिन स्ट्रीक' : 'day streak')
              : (isHindi ? `दिन स्ट्रीक!` : `day streak!`)}
          </p>
        </div>

        {/* 7-day chart */}
        <div className="flex justify-between gap-1">
          {last7.map((d, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
              <span className="text-xs text-muted-foreground">{d.dayLabel}</span>
              <div
                className={cn(
                  'flex h-12 w-full items-center justify-center rounded-lg border-2 transition-all',
                  d.done
                    ? 'border-accent bg-accent/15'
                    : 'border-border bg-muted/20'
                )}
              >
                {d.done ? (
                  <Flame className="h-5 w-5 fill-accent text-accent" />
                ) : (
                  <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            onClick={handleMarkDone}
            disabled={todayDone}
            className="flex-1 gap-2 focus-ring"
            size="sm"
          >
            <Check className="h-4 w-4" />
            {todayDone ? (isHindi ? 'आज पूरा' : 'Done today') : (isHindi ? 'आज पूरा चिह्नित करें' : 'Mark today done')}
          </Button>
          {todayDone && (
            <Button onClick={handleUndo} variant="outline" size="sm" className="focus-ring">
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// ---------- Health Profile Editor ----------

function HealthProfileEditor({ isHindi }: { isHindi: boolean }) {
  const [profile, setProfile] = React.useState<HealthProfile>(emptyProfile());
  const [saved, setSaved] = React.useState(false);

  React.useEffect(() => {
    setProfile(getProfile());
  }, []);

  function update<K extends keyof HealthProfile>(key: K, value: HealthProfile[K]) {
    setProfile((p) => ({ ...p, [key]: value }));
    setSaved(false);
  }

  function handleSave() {
    saveProfile(profile);
    setSaved(true);
    toast({
      title: isHindi ? 'प्रोफ़ाइल सहेजी गई' : 'Profile saved',
      description: isHindi ? 'यह अन्य फॉर्म में स्वतः भर जाएगी।' : 'It will pre-fill other forms across the app.',
    });
  }

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <UserCircle className="h-5 w-5 text-primary" />
          {isHindi ? 'स्वास्थ्य प्रोफ़ाइल' : 'Health Profile'}
        </CardTitle>
        <CardDescription>
          {isHindi
            ? 'यह जानकारी आहार, योग, और आयुर्वेद योजनाओं में स्वतः उपयोग होती है।'
            : 'This information is used automatically in diet, yoga, and Ayurveda plans.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Label className="text-xs">{isHindi ? 'नाम' : 'Name'}</Label>
            <Input value={profile.name} onChange={(e) => update('name', e.target.value)} className="mt-1 focus-ring" placeholder={isHindi ? 'आपका नाम' : 'Your name'} />
          </div>
          <div>
            <Label className="text-xs">{isHindi ? 'आयु' : 'Age'}</Label>
            <Input type="number" value={profile.age} onChange={(e) => update('age', e.target.value)} className="mt-1 focus-ring" placeholder="34" />
          </div>
          <div>
            <Label className="text-xs">{isHindi ? 'लिंग' : 'Sex'}</Label>
            <Select value={profile.sex} onValueChange={(v) => update('sex', v as HealthProfile['sex'])}>
              <SelectTrigger className="mt-1 focus-ring"><SelectValue placeholder={isHindi ? 'चुनें' : 'Select'} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="male">{isHindi ? 'पुरुष' : 'Male'}</SelectItem>
                <SelectItem value="female">{isHindi ? 'महिला' : 'Female'}</SelectItem>
                <SelectItem value="other">{isHindi ? 'अन्य' : 'Other'}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">{isHindi ? 'ऊंचाई (सेमी)' : 'Height (cm)'}</Label>
            <Input type="number" value={profile.heightCm} onChange={(e) => update('heightCm', e.target.value)} className="mt-1 focus-ring" placeholder="170" />
          </div>
          <div>
            <Label className="text-xs">{isHindi ? 'वज़न (किग्रा)' : 'Weight (kg)'}</Label>
            <Input type="number" value={profile.weightKg} onChange={(e) => update('weightKg', e.target.value)} className="mt-1 focus-ring" placeholder="65" />
          </div>
          <div>
            <Label className="text-xs">{isHindi ? 'आहार प्रकार' : 'Diet Type'}</Label>
            <Select value={profile.dietType} onValueChange={(v) => update('dietType', v as HealthProfile['dietType'])}>
              <SelectTrigger className="mt-1 focus-ring"><SelectValue placeholder={isHindi ? 'चुनें' : 'Select'} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="vegetarian">{isHindi ? 'शाकाहारी' : 'Vegetarian'}</SelectItem>
                <SelectItem value="vegan">{isHindi ? 'सम्पूर्ण शाकाहारी' : 'Vegan'}</SelectItem>
                <SelectItem value="eggetarian">{isHindi ? 'अंडाहारी' : 'Eggetarian'}</SelectItem>
                <SelectItem value="non-vegetarian">{isHindi ? 'मांसाहारी' : 'Non-vegetarian'}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label className="text-xs">{isHindi ? 'एलर्जी' : 'Allergies'}</Label>
            <Input value={profile.allergies} onChange={(e) => update('allergies', e.target.value)} className="mt-1 focus-ring" placeholder={isHindi ? 'जैसे: मूंगफली, दूध' : 'e.g. peanuts, dairy'} />
          </div>
          <div>
            <Label className="text-xs">{isHindi ? 'लक्ष्य' : 'Goal'}</Label>
            <Input value={profile.goal} onChange={(e) => update('goal', e.target.value)} className="mt-1 focus-ring" placeholder={isHindi ? 'जैसे: कोलेस्ट्रॉल कम करना' : 'e.g. lower cholesterol'} />
          </div>
          <div>
            <Label className="text-xs">{isHindi ? 'स्थितियां' : 'Conditions'}</Label>
            <Input value={profile.conditions} onChange={(e) => update('conditions', e.target.value)} className="mt-1 focus-ring" placeholder={isHindi ? 'जैसे: थायरॉइड, बीपी' : 'e.g. thyroid, BP'} />
          </div>
          <div>
            <Label className="text-xs">{isHindi ? 'दवाएं' : 'Medicines'}</Label>
            <Input value={profile.medications} onChange={(e) => update('medications', e.target.value)} className="mt-1 focus-ring" placeholder={isHindi ? 'वर्तमान दवाएं' : 'Current medicines'} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label className="text-xs">{isHindi ? 'गर्भावस्था/स्तनपान' : 'Pregnancy/Breastfeeding'}</Label>
            <Select value={profile.pregnancyStatus} onValueChange={(v) => update('pregnancyStatus', v as HealthProfile['pregnancyStatus'])}>
              <SelectTrigger className="mt-1 focus-ring"><SelectValue placeholder={isHindi ? 'चुनें' : 'Select'} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">{isHindi ? 'लागू नहीं' : 'N/A'}</SelectItem>
                <SelectItem value="pregnant">{isHindi ? 'गर्भवती' : 'Pregnant'}</SelectItem>
                <SelectItem value="breastfeeding">{isHindi ? 'स्तनपान' : 'Breastfeeding'}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">{isHindi ? 'दोष (आयुर्वेद)' : 'Dosha (Ayurveda)'}</Label>
            <Select value={profile.dosha} onValueChange={(v) => update('dosha', v as HealthProfile['dosha'])}>
              <SelectTrigger className="mt-1 focus-ring"><SelectValue placeholder={isHindi ? 'चुनें' : 'Select'} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="unknown">{isHindi ? 'नहीं पता' : 'Unknown'}</SelectItem>
                <SelectItem value="vata">Vata</SelectItem>
                <SelectItem value="pitta">Pitta</SelectItem>
                <SelectItem value="kapha">Kapha</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button onClick={handleSave} className="gap-2 focus-ring" variant={saved ? 'secondary' : 'default'}>
          {saved ? <><Check className="h-4 w-4" />{isHindi ? 'सहेजा गया' : 'Saved'}</> : <><Save className="h-4 w-4" />{isHindi ? 'प्रोफ़ाइल सहेजें' : 'Save Profile'}</>}
        </Button>
      </CardContent>
    </Card>
  );
}
