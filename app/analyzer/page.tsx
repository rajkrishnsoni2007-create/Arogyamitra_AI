'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  FileText,
  Upload,
  Sparkles,
  Loader2,
  AlertTriangle,
  UtensilsCrossed,
  Flower2,
  Leaf,
  BookOpen,
  HelpCircle,
  CheckCircle2,
  Printer,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { StatusBadge, SeverityBadge } from '@/components/status-badge';
import { useLanguage } from '@/components/language-provider';
import { toast } from '@/hooks/use-toast';
import { SAMPLE_REPORT_TEXT, SAMPLE_ANALYSIS, MAX_FILE_SIZE } from '@/lib/sample-data';
import { getProfile, saveFindings, saveAnalysis } from '@/lib/storage';
import type { AnalysisResult, ReaderMode, HealthProfile } from '@/lib/types';
import { cn } from '@/lib/utils';

/**
 * Report Analyzer page — the core feature.
 * User pastes text, uploads a file, or uses the sample report.
 * AI returns a structured analysis that renders as tables and cards.
 */
export default function AnalyzerPage() {
  const { t, lang } = useLanguage();
  const isHindi = lang === 'hi';
  const router = useRouter();

  const [inputText, setInputText] = React.useState('');
  const [mode, setMode] = React.useState<ReaderMode>('patient');
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<AnalysisResult | null>(null);
  const [understandRating, setUnderstandRating] = React.useState<number>(0);
  const [hoverRating, setHoverRating] = React.useState<number>(0);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Load sample report text into the textarea
  function loadSample() {
    setInputText(SAMPLE_REPORT_TEXT);
    setResult(null);
  }

  // Handle file upload (PDF or image) — reads as text for now
  // A full implementation would use OCR or PDF parsing
  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      toast({
        title: isHindi ? 'फ़ाइल बड़ी है' : 'File too large',
        description: isHindi ? 'कृपया 3 MB से कम फ़ाइल चुनें।' : 'Please choose a file under 3 MB.',
        variant: 'destructive',
      });
      return;
    }

    // Read the file as text (works for text-based PDFs that contain extractable text)
    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result as string;
      // For images, the reader returns base64 data which isn't useful as text.
      // We show a message for images since OCR isn't available client-side.
      if (file.type.startsWith('image/')) {
        setInputText(
          `[Photo uploaded: ${file.name}]\n\nPlease paste the visible text from your report photo, or use the sample report to try the feature.`
        );
        toast({
          title: isHindi ? 'फोटो अपलोड हुई' : 'Photo uploaded',
          description: isHindi
            ? 'फोटो से टेक्स्ट निकालने के लिए कृपया दिखाई देने वाला टेक्स्ट पेस्ट करें।'
            : 'To analyze, please paste the text visible in your photo, or try the sample report.',
        });
      } else {
        setInputText(text.slice(0, 20000));
      }
    };
    reader.onerror = () => {
      toast({
        title: isHindi ? 'फ़ाइल पढ़ने में त्रुटि' : 'Could not read file',
        description: isHindi ? 'कृपया एक वैध फ़ाइल चुनें।' : 'Please choose a valid file.',
        variant: 'destructive',
      });
    };
    reader.readAsText(file);
  }

  // Analyze the report — calls the AI API or uses the sample
  async function analyze() {
    if (!inputText.trim()) {
      toast({
        title: isHindi ? 'कोई इनपुट नहीं' : 'No input',
        description: isHindi ? 'कृपया रिपोर्ट टेक्स्ट पेस्ट करें या नमूना उपयोग करें।' : 'Please paste a report or use the sample.',
        variant: 'destructive',
      });
      return;
    }

    // If the input is the sample report, use the pre-built analysis (no AI needed)
    if (inputText.trim() === SAMPLE_REPORT_TEXT.trim()) {
      setResult(SAMPLE_ANALYSIS as AnalysisResult);
      saveAnalysis(SAMPLE_ANALYSIS);
      saveFindings(buildFindingsString(SAMPLE_ANALYSIS as AnalysisResult));
      setUnderstandRating(0);
      toast({
        title: isHindi ? 'नमूना विश्लेषण तैयार' : 'Sample analysis ready',
        description: isHindi ? 'AI के बिना तुरंत परिणाम देखें।' : 'Instant results without AI — try the full AI with your own report.',
      });
      return;
    }

    setLoading(true);
    setResult(null);
    try {
      const profile = getProfile();
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feature: 'analyze',
          reportText: inputText,
          mode,
          profile,
        }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      const analysis = data.data as AnalysisResult;
      setResult(analysis);
      saveAnalysis(analysis);
      saveFindings(buildFindingsString(analysis));
      setUnderstandRating(0);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.';
      toast({ title: isHindi ? 'विश्लेषण विफल' : 'Analysis failed', description: msg, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  }

  // Build a short findings string to pass to the planners
  function buildFindingsString(analysis: AnalysisResult): string {
    const abnormal = analysis.results.filter((r) => r.status !== 'normal');
    if (abnormal.length === 0) return 'All values within normal range.';
    return abnormal.map((r) => `${r.test}: ${r.value} ${r.unit} (${r.status}, ref: ${r.referenceRange})`).join('; ');
  }

  // Send findings to a planner page
  function sendToPlanner(planner: 'diet' | 'yoga' | 'ayurveda') {
    if (!result) return;
    const findings = buildFindingsString(result);
    saveFindings(findings);
    router.push(`/${planner}`);
  }

  const modeLabels: Record<ReaderMode, string> = {
    patient: t('analyzer.mode.patient'),
    caregiver: t('analyzer.mode.caregiver'),
    student: t('analyzer.mode.student'),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl">{t('analyzer.title')}</h1>
        <p className="mt-2 text-muted-foreground">
          {isHindi
            ? 'अपनी लैब रिपोर्ट पेस्ट करें या अपलोड करें। AI इसे सरल भाषा में समझाएगा।'
            : 'Paste or upload your lab report. The AI explains every value in plain language.'}
        </p>
      </div>

      {/* Privacy note */}
      <div className="mb-6 flex items-start gap-2 rounded-lg border border-border bg-muted/50 p-3 text-sm text-muted-foreground">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p>
          {isHindi
            ? 'गोपनीयता: आपकी प्रोफ़ाइल और ट्रैकर आपके ब्राउज़र में रहते हैं। रिपोर्ट टेक्स्ट विश्लेषण के लिए AI को भेजी जाती है लेकिन संग्रहीत नहीं होती।'
            : 'Privacy: Your profile and trackers stay in your browser. Report text is sent to the AI for analysis but is not stored anywhere.'}
        </p>
      </div>

      {/* Input section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            {isHindi ? 'रिपोर्ट इनपुट' : 'Report Input'}
          </CardTitle>
          <CardDescription>
            {isHindi ? 'तीन तरीके से रिपोर्ट दें' : 'Three ways to provide your report'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="paste">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="paste" className="gap-1.5 text-xs sm:text-sm">
                <FileText className="h-4 w-4" />
                {t('analyzer.input.paste')}
              </TabsTrigger>
              <TabsTrigger value="upload" className="gap-1.5 text-xs sm:text-sm">
                <Upload className="h-4 w-4" />
                {t('analyzer.input.upload')}
              </TabsTrigger>
              <TabsTrigger value="sample" className="gap-1.5 text-xs sm:text-sm">
                <Sparkles className="h-4 w-4" />
                {t('analyzer.input.sample')}
              </TabsTrigger>
            </TabsList>

            {/* Paste tab */}
            <TabsContent value="paste" className="space-y-3">
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={isHindi
                  ? 'यहाँ अपनी लैब रिपोर्ट का टेक्स्ट पेस्ट करें...\n\nउदाहरण:\nHemoglobin: 10.2 g/dL (Ref: 12.0-15.0)\nLDL: 155 mg/dL (Ref: < 100)'
                  : 'Paste your lab report text here...\n\nExample:\nHemoglobin: 10.2 g/dL (Ref: 12.0-15.0)\nLDL: 155 mg/dL (Ref: < 100)'}
                className="min-h-[200px] font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">
                {inputText.length > 0 && `${inputText.length} characters`}
              </p>
            </TabsContent>

            {/* Upload tab */}
            <TabsContent value="upload" className="space-y-3">
              <div
                className="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border p-8 text-center transition-colors hover:border-primary/40"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) {
                    // Simulate the input change
                    const dt = new DataTransfer();
                    dt.items.add(file);
                    if (fileInputRef.current) {
                      fileInputRef.current.files = dt.files;
                      fileInputRef.current.dispatchEvent(new Event('change'));
                    }
                  }
                }}
              >
                <Upload className="h-10 w-10 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">
                    {isHindi ? 'PDF या फोटो यहाँ खींचें' : 'Drag a PDF or photo here'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {isHindi ? 'या बटन पर क्लिक करें — अधिकतम 3 MB' : 'or click the button below — max 3 MB'}
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="focus-ring"
                >
                  <Upload className="h-4 w-4" />
                  {isHindi ? 'फ़ाइल चुनें' : 'Choose File'}
                </Button>
              </div>
              {inputText && (
                <Textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="File content appears here..."
                  className="min-h-[100px] font-mono text-sm"
                />
              )}
            </TabsContent>

            {/* Sample tab */}
            <TabsContent value="sample">
              <div className="space-y-3">
                <div className="rounded-lg border border-accent/30 bg-accent/5 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <p className="text-sm font-medium">
                      {isHindi ? 'नमूना रिपोर्ट — AI के बिना काम करती है' : 'Sample Report — works without AI'}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {isHindi
                      ? 'यह एक काल्पनिक रिपोर्ट है जिसमें CBC, लिपिड, थायरॉइड, और विटामिन डी परिणाम शामिल हैं। इसे आज़माएं और पूरा विश्लेषण देखें।'
                      : 'A fictional report with CBC, lipid, thyroid, and vitamin D results. Try it to see the full analysis without needing an API key.'}
                  </p>
                  <pre className="max-h-48 overflow-auto rounded-md bg-muted p-3 text-xs font-mono whitespace-pre-wrap">
                    {SAMPLE_REPORT_TEXT}
                  </pre>
                </div>
                <Button onClick={loadSample} variant="outline" className="w-full focus-ring">
                  <Sparkles className="h-4 w-4" />
                  {isHindi ? 'नमूना रिपोर्ट लोड करें' : 'Load Sample Report'}
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          {/* Reader mode selector */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">{t('analyzer.mode')}</Label>
            <RadioGroup
              value={mode}
              onValueChange={(v) => setMode(v as ReaderMode)}
              className="grid grid-cols-1 gap-2 sm:grid-cols-3"
            >
              {(Object.keys(modeLabels) as ReaderMode[]).map((m) => (
                <Label
                  key={m}
                  htmlFor={`mode-${m}`}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition-colors hover:bg-muted focus-ring',
                    mode === m && 'border-primary bg-primary/5'
                  )}
                >
                  <RadioGroupItem value={m} id={`mode-${m}`} />
                  {modeLabels[m]}
                </Label>
              ))}
            </RadioGroup>
            <p className="text-xs text-muted-foreground">
              {mode === 'student' && (isHindi
                ? 'छात्र मोड: हर परिणाम में शब्दावली और सीखने के नोट्स शामिल हैं।'
                : 'Student mode: each result includes terminology and learning notes.')}
              {mode === 'patient' && (isHindi
                ? 'रोगी मोड: बिल्कुल सरल भाषा, कोई तकनीकी शब्द नहीं।'
                : 'Patient mode: simple everyday words, no medical jargon.')}
              {mode === 'caregiver' && (isHindi
                ? 'देखभालकर्ता मोड: व्यावहारिक देखभाल सुझाव शामिल।'
                : 'Caregiver mode: includes practical care tips.')}
            </p>
          </div>

          {/* Analyze button */}
          <Button
            onClick={analyze}
            disabled={loading || !inputText.trim()}
            size="lg"
            className="w-full gap-2 focus-ring"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                {isHindi ? 'विश्लेषण हो रहा है...' : 'Analyzing...'}
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                {t('analyzer.analyze')}
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Results section */}
      {loading && <ResultsSkeleton isHindi={isHindi} />}

      {result && !loading && (
        <div className="space-y-6 animate-fade-in">
          {/* Urgent banner */}
          {result.hasUrgentFindings && (
            <div className="flex items-start gap-3 rounded-xl border-2 border-destructive bg-destructive/10 p-4">
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-destructive" />
              <div>
                <p className="font-semibold text-destructive">
                  {isHindi ? 'तुरंत चिकित्सा सहायता लें' : 'Seek Medical Help Immediately'}
                </p>
                <p className="text-sm text-destructive/90 mt-1">{result.urgentMessage}</p>
              </div>
            </div>
          )}

          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle>{result.reportTitle}</CardTitle>
              <CardDescription className="text-base text-foreground/80 mt-2">{result.summary}</CardDescription>
            </CardHeader>
          </Card>

          {/* Results table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {isHindi ? 'परिणाम तालिका' : 'Results Table'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="pb-2 pr-4 font-medium">{isHindi ? 'टेस्ट' : 'Test'}</th>
                      <th className="pb-2 pr-4 font-medium">{isHindi ? 'मान' : 'Value'}</th>
                      <th className="pb-2 pr-4 font-medium">{isHindi ? 'इकाई' : 'Unit'}</th>
                      <th className="pb-2 pr-4 font-medium">{isHindi ? 'संदर्भ सीमा' : 'Reference Range'}</th>
                      <th className="pb-2 pr-4 font-medium">{isHindi ? 'स्थिति' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.results.map((r, i) => (
                      <tr key={i} className="border-b last:border-0 align-top">
                        <td className="py-3 pr-4 font-medium">{r.test}</td>
                        <td className="py-3 pr-4 font-mono">{r.value}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{r.unit}</td>
                        <td className="py-3 pr-4 text-muted-foreground font-mono text-xs">{r.referenceRange}</td>
                        <td className="py-3 pr-4"><StatusBadge status={r.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="space-y-3 md:hidden">
                {result.results.map((r, i) => (
                  <div key={i} className="rounded-lg border p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{r.test}</span>
                      <StatusBadge status={r.status} />
                    </div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-mono text-lg font-semibold">{r.value}</span>
                      <span className="text-xs text-muted-foreground">{r.unit}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Ref: {r.referenceRange}</p>
                  </div>
                ))}
              </div>

              {/* Plain meanings (expandable below table) */}
              <Separator className="my-4" />
              <div className="space-y-3">
                <h4 className="text-sm font-semibold">{isHindi ? 'आसान शब्दों में अर्थ' : 'Plain-Language Meanings'}</h4>
                {result.results.map((r, i) => (
                  <div key={i} className="rounded-lg bg-muted/50 p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{r.test}</span>
                      <StatusBadge status={r.status} />
                    </div>
                    <p className="text-sm text-muted-foreground">{r.plainMeaning}</p>
                    {r.learningNote && mode === 'student' && (
                      <div className="mt-2 rounded-md bg-primary/5 p-2 text-xs text-primary">
                        <BookOpen className="inline h-3 w-3 mr-1" />
                        {r.learningNote}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Attention cards */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {isHindi ? 'क्या ध्यान देने योग्य है' : 'What Needs Attention'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.attentionCards.map((card, i) => (
                <div key={i} className="rounded-xl border p-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className="font-semibold text-sm">{card.title}</h4>
                    <SeverityBadge severity={card.severity} />
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{card.detail}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {card.relatedTests.map((test) => (
                      <Badge key={test} variant="secondary" className="text-xs">{test}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Food & movement direction */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <UtensilsCrossed className="h-5 w-5 text-accent" />
                  {isHindi ? 'आहार दिशा' : 'Food Direction'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {result.foodDirection.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Flower2 className="h-5 w-5 text-success" />
                  {isHindi ? 'गति दिशा' : 'Movement Direction'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {result.movementDirection.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Send to planners */}
          <Card className="border-primary/30 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-base">
                {isHindi ? 'अपने निष्कर्षों से योजना बनाएं' : 'Build a Plan from Your Findings'}
              </CardTitle>
              <CardDescription>
                {isHindi
                  ? 'अपने असामान्य परिणामों को आहार, योग, या आयुर्वेद योजना में भेजें।'
                  : 'Send your abnormal findings to the diet, yoga, or Ayurveda planner for personalized guidance.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button onClick={() => sendToPlanner('diet')} className="gap-2 focus-ring">
                <UtensilsCrossed className="h-4 w-4" />
                {t('analyzer.sendToDiet')}
              </Button>
              <Button onClick={() => sendToPlanner('yoga')} className="gap-2 focus-ring" variant="outline">
                <Flower2 className="h-4 w-4" />
                {t('analyzer.sendToYoga')}
              </Button>
              <Button onClick={() => sendToPlanner('ayurveda')} className="gap-2 focus-ring" variant="outline">
                <Leaf className="h-4 w-4" />
                {t('analyzer.sendToAyurveda')}
              </Button>
            </CardContent>
          </Card>

          {/* Doctor questions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <HelpCircle className="h-5 w-5 text-primary" />
                {isHindi ? 'डॉक्टर से पूछने योग्य प्रश्न' : 'Questions for Your Doctor'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {result.doctorQuestions.map((q, i) => (
                <div key={i} className="rounded-lg border p-3">
                  <p className="font-medium text-sm">{q.question}</p>
                  <p className="text-xs text-muted-foreground mt-1">{q.reason}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Glossary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-5 w-5 text-primary" />
                {isHindi ? 'शब्दावली' : 'Glossary'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-3 sm:grid-cols-2">
                {result.glossary.map((g, i) => (
                  <div key={i} className="rounded-lg bg-muted/50 p-3">
                    <dt className="font-medium text-sm">{g.term}</dt>
                    <dd className="text-sm text-muted-foreground mt-1">{g.definition}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>

          {/* Understanding rating */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t('analyzer.understand')}</CardTitle>
              <CardDescription>
                {isHindi ? '1 = बिल्कुल नहीं समझा, 5 = बहुत अच्छी तरह समझा' : '1 = did not understand at all, 5 = understood very well'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => setUnderstandRating(n)}
                    onMouseEnter={() => setHoverRating(n)}
                    onMouseLeave={() => setHoverRating(0)}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-semibold transition-all focus-ring',
                      (hoverRating || understandRating) >= n
                        ? 'border-accent bg-accent text-accent-foreground'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    )}
                    aria-label={`Rate ${n} out of 5`}
                  >
                    {n}
                  </button>
                ))}
                {understandRating > 0 && (
                  <span className="ml-3 text-sm text-muted-foreground">
                    {understandRating >= 4
                      ? (isHindi ? 'शानदार! अब आप समझदारी से डॉक्टर से बात कर सकते हैं।' : 'Great! You can now talk to your doctor with confidence.')
                      : (isHindi ? 'कोई बात नहीं — चैटबॉट से और पूछें या डॉक्टर से बात करें।' : 'No worries — ask the chatbot for more help or talk to your doctor.')}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Print button */}
          <div className="flex justify-end no-print">
            <Button variant="outline" onClick={() => window.print()} className="gap-2 focus-ring">
              <Printer className="h-4 w-4" />
              {isHindi ? 'प्रिंट करें' : 'Print / Save PDF'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Loading skeleton shown while the AI is analyzing.
 */
function ResultsSkeleton({ isHindi }: { isHindi: boolean }) {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-24 rounded-xl bg-muted" />
      <div className="h-64 rounded-xl bg-muted" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-48 rounded-xl bg-muted" />
        <div className="h-48 rounded-xl bg-muted" />
      </div>
      <p className="text-center text-sm text-muted-foreground">
        {isHindi ? 'AI आपकी रिपोर्ट का विश्लेषण कर रहा है...' : 'The AI is analyzing your report...'}
      </p>
    </div>
  );
}
