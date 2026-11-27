'use client';

import * as React from 'react';
import {
  Leaf,
  Loader2,
  Sparkles,
  Sun,
  Moon,
  Sunrise,
  Sunset,
  Coffee,
  Bed,
  UtensilsCrossed,
  AlertTriangle,
  Pill,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/components/language-provider';
import { toast } from '@/hooks/use-toast';
import { getProfile, getFindings } from '@/lib/storage';
import type { AyurvedaGuide, HealthProfile } from '@/lib/types';

/**
 * Ayurveda Guide page.
 * Dosha-aware food (ahara) and daily routine (dinacharya) first,
 * then common kitchen herbs, then basic supplements to discuss with a doctor.
 */
export default function AyurvedaPage() {
  const { lang } = useLanguage();
  const isHindi = lang === 'hi';

  const [guide, setGuide] = React.useState<AyurvedaGuide | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [dosha, setDosha] = React.useState<string>('');
  const [findings, setFindings] = React.useState('');
  const [profile, setProfile] = React.useState<HealthProfile | null>(null);

  React.useEffect(() => {
    setFindings(getFindings());
    const p = getProfile();
    setProfile(p);
    if (p.dosha && p.dosha !== 'unknown') setDosha(p.dosha);
  }, []);

  async function generateGuide() {
    setLoading(true);
    setGuide(null);
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feature: 'ayurveda', dosha, findings, profile }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setGuide(data.data as AyurvedaGuide);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.';
      toast({ title: isHindi ? 'गाइड नहीं बनी' : 'Guide generation failed', description: msg, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  }

  // Auto-generate if findings exist
  React.useEffect(() => {
    if (findings && !guide && !loading) {
      generateGuide();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [findings]);

  const routineIcons: Record<string, typeof Sun> = {
    morning: Sunrise,
    '6': Sunrise,
    '7': Sun,
    '8': Coffee,
    noon: Sun,
    '12': UtensilsCrossed,
    evening: Sunset,
    '17': Sunset,
    '18': Sunset,
    night: Moon,
    '20': Moon,
    '21': Bed,
    '22': Bed,
  };

  function getRoutineIcon(time: string) {
    const lower = time.toLowerCase();
    for (const key in routineIcons) {
      if (lower.includes(key)) return routineIcons[key];
    }
    return Clock;
  }

  // Check if user is pregnant/breastfeeding/under 18 for safety notice
  const needsRestriction =
    profile?.pregnancyStatus === 'pregnant' ||
    profile?.pregnancyStatus === 'breastfeeding' ||
    (profile?.age && parseInt(profile.age) < 18);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl flex items-center gap-3">
          <Leaf className="h-8 w-8 text-primary" />
          {isHindi ? 'आयुर्वेद गाइड' : 'Ayurveda Guide'}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {isHindi
            ? 'दोष-आधारित आहार और दिनचर्या, फिर रसोई की जड़ी-बूटियां, फिर बुनियादी सप्लिमेंट जो डॉक्टर से जांचें।'
            : 'Dosha-aware food and daily routine first, then kitchen herbs, then basic supplements to confirm with your doctor.'}
        </p>
      </div>

      {/* Safety disclaimer */}
      <div className="mb-6 flex items-start gap-2 rounded-lg border border-warning/30 bg-warning/5 p-3 text-sm">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
        <p className="text-muted-foreground">
          {isHindi
            ? 'आयुर्वेद पारंपरिक कल्याण मार्गदर्शन है, निदान नहीं। साक्ष्य भिन्न होता है। केवल सामान्य रसोई जड़ी-बूटियां, कोई धातु/भस्म नहीं। हमेशा अपने डॉक्टर से पुष्टि करें।'
            : 'Ayurveda is traditional wellness guidance, not a prescription. Evidence varies. Only common kitchen herbs — no rasa-shastra or bhasma. Always confirm with your doctor.'}
        </p>
      </div>

      {/* Pregnancy/breastfeeding/under-18 notice */}
      {needsRestriction && (
        <div className="mb-6 flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p className="text-muted-foreground">
            {isHindi
              ? 'गर्भवती/स्तनपान/18 वर्ष से कम: केवल आहार और दिनचर्या सुझाव। कोई जड़ी-बूटी या सप्लिमेंट नहीं।'
              : 'Pregnant/breastfeeding/under 18: food and lifestyle guidance only. No herbs or supplements will be recommended.'}
          </p>
        </div>
      )}

      {/* Dosha selector */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">{isHindi ? 'अपना दोष चुनें' : 'Select Your Dosha'}</CardTitle>
          <CardDescription>
            {isHindi
              ? 'वात, पित्त, कफ, या त्रिदोष (संतुलित)। नहीं पता? त्रिदोष चुनें।'
              : 'Vata, Pitta, Kapha, or Tridoshic (balanced). Not sure? Choose Tridoshic.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <Select value={dosha} onValueChange={setDosha}>
            <SelectTrigger className="w-[200px] focus-ring">
              <SelectValue placeholder={isHindi ? 'दोष चुनें' : 'Select dosha'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="vata">Vata</SelectItem>
              <SelectItem value="pitta">Pitta</SelectItem>
              <SelectItem value="kapha">Kapha</SelectItem>
              <SelectItem value="tridosha">Tridoshic (Balanced)</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={generateGuide} disabled={loading} className="gap-2 focus-ring">
            {loading ? (
              <><Loader2 className="h-5 w-5 animate-spin" />{isHindi ? 'बन रहा है...' : 'Generating...'}</>
            ) : (
              <><Sparkles className="h-5 w-5" />{isHindi ? 'गाइड बनाएं' : 'Generate Guide'}</>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-4 animate-pulse">
          <div className="h-16 rounded-lg bg-muted" />
          <div className="h-48 rounded-xl bg-muted" />
          <div className="h-48 rounded-xl bg-muted" />
        </div>
      )}

      {/* Guide results */}
      {guide && !loading && (
        <div className="space-y-6 animate-fade-in">
          {/* Dosha badge */}
          <div className="flex items-center gap-2">
            <Badge className="bg-primary/10 text-primary border-primary/20">{guide.dosha}</Badge>
            <span className="text-sm text-muted-foreground">{isHindi ? 'आधारित आयुर्वेदिक गाइड' : 'based Ayurvedic guide'}</span>
          </div>

          <Tabs defaultValue="food">
            <div className="overflow-x-auto pb-2">
              <TabsList className="inline-flex w-max">
                <TabsTrigger value="food" className="gap-1.5 text-xs sm:text-sm">
                  <UtensilsCrossed className="h-3.5 w-3.5" />
                  {isHindi ? 'आहार (Food)' : 'Ahara (Food)'}
                </TabsTrigger>
                <TabsTrigger value="routine" className="gap-1.5 text-xs sm:text-sm">
                  <Sun className="h-3.5 w-3.5" />
                  {isHindi ? 'दिनचर्या' : 'Dinacharya'}
                </TabsTrigger>
                <TabsTrigger value="herbs" className="gap-1.5 text-xs sm:text-sm">
                  <Leaf className="h-3.5 w-3.5" />
                  {isHindi ? 'जड़ी-बूटियां' : 'Kitchen Herbs'}
                </TabsTrigger>
                {!needsRestriction && (
                  <TabsTrigger value="supplements" className="gap-1.5 text-xs sm:text-sm">
                    <Pill className="h-3.5 w-3.5" />
                    {isHindi ? 'सप्लिमेंट' : 'Supplements'}
                  </TabsTrigger>
                )}
              </TabsList>
            </div>

            {/* Food tab */}
            <TabsContent value="food" className="space-y-4">
              {guide.foods.map((food, i) => (
                <Card key={i}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{food.category}</CardTitle>
                      <Badge variant="secondary" className="capitalize text-xs">{food.doshaBalance}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <h4 className="mb-2 text-xs font-semibold uppercase text-success">
                          {isHindi ? 'खाएं' : 'Favor'}
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {food.foods.map((f, j) => (
                            <span key={j} className="rounded-full bg-success/10 px-3 py-1 text-xs text-success">{f}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="mb-2 text-xs font-semibold uppercase text-destructive">
                          {isHindi ? 'बचें' : 'Avoid'}
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {food.avoid.map((a, j) => (
                            <span key={j} className="rounded-full bg-destructive/10 px-3 py-1 text-xs text-destructive">{a}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Routine tab */}
            <TabsContent value="routine">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{isHindi ? 'दिनचर्या (दैनिक दिनचर्या)' : 'Dinacharya (Daily Routine)'}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {guide.routine.map((r, i) => {
                    const Icon = getRoutineIcon(r.time);
                    return (
                      <div key={i} className="flex items-start gap-3 rounded-lg border p-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold">{r.time}</span>
                            <span className="text-sm text-muted-foreground">— {r.activity}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">{r.benefit}</p>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Herbs tab */}
            <TabsContent value="herbs" className="space-y-4">
              {needsRestriction ? (
                <Card className="border-primary/30 bg-primary/5">
                  <CardContent className="p-6 text-center text-sm text-muted-foreground">
                    {isHindi
                      ? 'गर्भवती/स्तनपान/18 वर्ष से कम उपयोगकर्ताओं के लिए जड़ी-बूटियां नहीं दी जातीं।'
                      : 'Herbs are not recommended for pregnant/breastfeeding/under-18 users.'}
                  </CardContent>
                </Card>
              ) : (
                <>
                  {profile?.medications && (
                    <div className="flex items-start gap-2 rounded-lg border border-warning/30 bg-warning/5 p-3 text-sm">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                      <p className="text-muted-foreground">
                        {isHindi
                          ? 'आपने दवाएं बताई हैं। जड़ी-बूटियां दवाओं से प्रतिक्रिया कर सकती हैं। जोड़ने से पहले अपने डॉक्टर या फार्मासिस्ट से बात करें।'
                          : 'You have listed medicines. Herbs may interact with your medicines. Consult your doctor or pharmacist before adding any herb.'}
                      </p>
                    </div>
                  )}
                  {guide.herbs.map((herb, i) => (
                    <Card key={i}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <Leaf className="h-4 w-4 text-primary" />
                            <h4 className="font-semibold text-sm">{herb.name}</h4>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{herb.use}</p>
                        <div className="flex items-start gap-1.5 rounded-md bg-warning/5 p-2 text-xs text-muted-foreground">
                          <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-warning" />
                          <span><strong>{isHindi ? 'सावधानी: ' : 'Caution: '}</strong>{herb.caution}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </>
              )}
            </TabsContent>

            {/* Supplements tab */}
            {!needsRestriction && (
              <TabsContent value="supplements" className="space-y-4">
                <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                  <p className="text-muted-foreground">
                    {isHindi
                      ? 'सप्लिमेंट केवल आपकी रिपोर्ट के निष्कर्ष से जुड़े हैं। खुराक के लिए अपने डॉक्टर या फार्मासिस्ट से पुष्टि करें।'
                      : 'Supplements are matched to your report findings only. Confirm the dose with your doctor or pharmacist.'}
                  </p>
                </div>
                {guide.supplements.map((sup, i) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Pill className="h-4 w-4 text-accent" />
                        <h4 className="font-semibold text-sm">{sup.name}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        <strong>{isHindi ? 'निष्कर्ष: ' : 'Finding: '}</strong>{sup.matchesFinding}
                      </p>
                      <div className="flex items-start gap-1.5 rounded-md bg-warning/5 p-2 text-xs text-muted-foreground">
                        <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-warning" />
                        <span>{sup.caution}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            )}
          </Tabs>
        </div>
      )}
    </div>
  );
}
