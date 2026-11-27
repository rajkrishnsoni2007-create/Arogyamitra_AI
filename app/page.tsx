'use client';

import Link from 'next/link';
import {
  FileText,
  UtensilsCrossed,
  Flower2,
  Leaf,
  MessageCircle,
  Calculator,
  Droplets,
  Flame,
  UserCircle,
  ArrowRight,
  CheckCircle2,
  Users,
  GraduationCap,
  HeartHandshake,
  Stethoscope,
  ShieldCheck,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useLanguage } from '@/components/language-provider';

/**
 * Home page — the landing experience.
 * Sections: hero, three steps, feature cards, who it's for, FAQ.
 */
export default function HomePage() {
  const { t, lang } = useLanguage();
  const isHindi = lang === 'hi';

  const steps = [
    {
      icon: FileText,
      title: isHindi ? 'रिपोर्ट अपलोड करें' : 'Upload Your Report',
      desc: isHindi
        ? 'अपनी लैब रिपोर्ट पेस्ट करें, PDF अपलोड करें, या फोटो लें। या नमूना रिपोर्ट आज़माएं।'
        : 'Paste text, upload a PDF or photo, or try the built-in sample report. No AI key needed for the sample.',
    },
    {
      icon: Sparkles,
      title: isHindi ? 'सरल भाषा में समझें' : 'Understand in Plain Language',
      desc: isHindi
        ? 'हर मान का अर्थ, क्या सामान्य है, क्या ध्यान देने योग्य है, और डॉक्टर से क्या पूछें।'
        : 'Every value explained. See what is normal, what needs attention, and what to ask your doctor.',
    },
    {
      icon: Leaf,
      title: isHindi ? 'अपनी दिनचर्या बनाएं' : 'Build Your Routine',
      desc: isHindi
        ? 'अपने निष्कर्षों पर आधारित आहार, योग, और आयुर्वेदिक मार्गदर्शन पाएं।'
        : 'Get diet, yoga, and Ayurvedic guidance built from your actual findings — not generic advice.',
    },
  ];

  const features = [
    {
      icon: FileText,
      title: isHindi ? 'रिपोर्ट विश्लेषक' : 'Report Analyzer',
      desc: isHindi
        ? 'रंग-कोडित तालिका, "ध्यान दें" कार्ड, शब्दावली, आपातकालीन चेतावनी, और समझ रेटिंग।'
        : 'Colour-coded table, attention cards, glossary, urgent banner, understanding rating, and three reader modes.',
      href: '/analyzer',
      color: 'text-primary',
    },
    {
      icon: UtensilsCrossed,
      title: isHindi ? 'आहार योजना' : 'Diet Planner',
      desc: isHindi
        ? '7-दिन की योजना, दिन-दर-दिन भोजन कार्ड, आपकी एलर्जी और आहार प्रकार के अनुसार।'
        : '7-day plan browsable as meal cards, tailored to your diet type, allergies, goals, and report findings.',
      href: '/diet',
      color: 'text-accent',
    },
    {
      icon: Flower2,
      title: isHindi ? 'योग योजना' : 'Yoga Planner',
      desc: isHindi
        ? 'पारंपरिक आसन और प्राणायाम, लाभ, सावधानियां, और हर मुद्रा पर टाइमर।'
        : 'Traditional asanas and pranayama with benefits, steps, precautions, a per-pose timer, and streak tracking.',
      href: '/yoga',
      color: 'text-success',
    },
    {
      icon: Leaf,
      title: isHindi ? 'आयुर्वेद गाइड' : 'Ayurveda Guide',
      desc: isHindi
        ? 'दोष-आधारित आहार, दिनचर्या, रसोई की जड़ी-बूटियां, और बुनियादी सप्लिमेंट।'
        : 'Dosha-aware food and daily routine first, then kitchen herbs, then basic supplements to discuss with your doctor.',
      href: '/ayurveda',
      color: 'text-primary',
    },
    {
      icon: MessageCircle,
      title: isHindi ? 'AI चैटबॉट' : 'AI Chatbot',
      desc: isHindi
        ? 'हर पेज पर तैरता विजेट, आवाज़ इनपुट, हिंदी/अंग्रेज़ी, त्वरित सवाल बटन।'
        : 'Floating widget on every page, voice input, Hindi/English, quick-question buttons — powered by Gemini.',
      href: '/analyzer',
      color: 'text-accent',
    },
    {
      icon: Calculator,
      title: isHindi ? 'स्वास्थ्य उपकरण' : 'Wellness Tools',
      desc: isHindi
        ? 'BMI गेज, जल ट्रैकर, योग स्ट्रीक चार्ट, और स्वास्थ्य प्रोफ़ाइल जो फॉर्म भरती है।'
        : 'BMI gauge, 8 water glasses a day, 7-day yoga streak chart, and a health profile that pre-fills your forms.',
      href: '/tools',
      color: 'text-success',
    },
  ];

  const userGroups = [
    {
      icon: HeartHandshake,
      title: isHindi ? 'रोगी' : 'Patients',
      desc: isHindi
        ? 'जो लैब रिपोर्ट पकड़े हैं और समझना चाहते हैं कि उनके परिणाम का अर्थ है।'
        : 'Anyone holding a lab report who wants to understand what their results mean in everyday words.',
    },
    {
      icon: Users,
      title: isHindi ? 'देखभालकर्ता' : 'Caregivers',
      desc: isHindi
        ? 'जो अपने परिवार की देखभाल करते हैं और व्यावहारिक सुझाव चाहते हैं।'
        : 'Family members managing a loved one\'s care who need practical, plain-language guidance.',
    },
    {
      icon: GraduationCap,
      title: isHindi ? 'छात्र और शिक्षक' : 'Students & Educators',
      desc: isHindi
        ? 'स्वास्थ्य विज्ञान के छात्र जो सीखना चाहते हैं कि रिपोर्ट कैसे बनती और समझाई जाती है।'
        : 'Health-science students learning how reports are structured and explained, with a dedicated student mode.',
    },
  ];

  const faqs = [
    {
      q: isHindi ? 'क्या यह ऐप मेरी बीमारी का निदान करता है?' : 'Does this app diagnose my condition?',
      a: isHindi
        ? 'नहीं। यह एक शैक्षणिक उपकरण है जो आपकी रिपोर्ट को सरल भाषा में समझाता है। निदान हमेशा डॉक्टर करते हैं।'
        : 'No. It is an educational tool that explains your report in plain language. Diagnosis is always done by a doctor.',
    },
    {
      q: isHindi ? 'क्या मेरा डेटा सुरक्षित है?' : 'Is my data safe?',
      a: isHindi
        ? 'आपकी प्रोफ़ाइल, जल ट्रैकर, और योग स्ट्रीक आपके ब्राउज़र में रहते हैं। कोई डेटाबेस नहीं है। रिपोर्ट टेक्स्ट AI को भेजी जाती है लेकिन संग्रहीत नहीं होती।'
        : 'Your profile, water tracker, and yoga streak stay in your browser (localStorage). There is no database. Report text is sent to the AI for analysis but not stored.',
    },
    {
      q: isHindi ? 'क्या मुझे AI API कुंजी चाहिए?' : 'Do I need an AI API key?',
      a: isHindi
        ? 'हां, पूर्ण AI सुविधाओं के लिए। लेकिन नमूना रिपोर्ट बिना कुंजी के काम करती है। GEMINI_API_KEY को .env.local में रखें।'
        : 'Yes, for full AI features. But the built-in sample report works without any key. Add GEMINI_API_KEY to .env.local to enable AI analysis.',
    },
    {
      q: isHindi ? 'क्या आयुर्वेदिक सुझाव वैज्ञानिक हैं?' : 'Are the Ayurvedic suggestions scientifically proven?',
      a: isHindi
        ? 'आयुर्वेद पारंपरिक कल्याण मार्गदर्शन है। साक्ष्य भिन्न होता है। हम केवल सामान्य रसोई जड़ी-बूटियां देते हैं, प्रत्येक के साथ सावधानी।'
        : 'Ayurveda is traditional wellness guidance. Evidence varies. We only list common kitchen herbs, each with a caution, and basic supplements to confirm with your doctor.',
    },
    {
      q: isHindi ? 'क्या यह मोबाइल पर काम करता है?' : 'Does it work on mobile?',
      a: isHindi
        ? 'हां, यह पूरी तरह से मोबाइल-अनुकूल है। सभी स्क्रीन आकारों पर काम करता है, डार्क मोड सहित।'
        : 'Yes, it is fully responsive and works on all screen sizes, including dark mode.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Decorative gradient background */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-accent/5 to-transparent" />
        <div className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute left-0 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-5 gap-1.5 px-3 py-1.5 text-sm animate-fade-in">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              {t('home.hero.badge')}
            </Badge>
            <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl animate-slide-up">
              {isHindi ? (
                <>लैब रिपोर्ट से दिनचर्या तक — <span className="text-primary">सरल भाषा में</span></>
              ) : (
                <>
                  From Lab Report to Wellness Routine — <span className="text-primary">In Plain Language</span>
                </>
              )}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground animate-slide-up" style={{ animationDelay: '0.1s' }}>
              {t('home.hero.subtitle')}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link href="/analyzer">
                <Button size="lg" className="gap-2 focus-ring">
                  <FileText className="h-5 w-5" />
                  {t('home.hero.cta')}
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="gap-2 focus-ring">
                  {t('home.hero.secondary')}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-success" />
              {isHindi ? 'कोई निदान नहीं' : 'No diagnosing'}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success" />
              {isHindi ? 'डेटा आपके ब्राउज़र में' : 'Data stays on your device'}
            </span>
            <span className="flex items-center gap-1.5">
              <Stethoscope className="h-4 w-4 text-success" />
              {isHindi ? 'डॉक्टर से पूछने योग्य प्रश्न' : 'Doctor-ready questions'}
            </span>
          </div>
        </div>
      </section>

      {/* Three Steps */}
      <section className="border-y border-border/40 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">{t('home.steps.title')}</h2>
            <p className="mt-3 text-muted-foreground">{t('home.steps.subtitle')}</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={i} className="relative text-center">
                {/* Step number */}
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <step.icon className="h-7 w-7" />
                </div>
                <div className="mb-2 text-sm font-bold text-accent">STEP {i + 1}</div>
                <h3 className="mb-2 font-serif text-xl font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
                {/* Arrow between steps (desktop) */}
                {i < steps.length - 1 && (
                  <div className="absolute top-7 -right-4 hidden h-8 w-8 items-center justify-center text-border md:flex">
                    <ArrowRight className="h-6 w-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">{t('home.features.title')}</h2>
          <p className="mt-3 text-muted-foreground">
            {isHindi
              ? 'हर उपकरण आपकी रिपोर्ट के निष्कर्षों से जुड़ा है'
              : 'Every tool connects back to your report findings'}
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Link key={i} href={f.href} className="group">
              <Card className="h-full transition-all hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <CardHeader>
                  <div className={`mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-muted ${f.color}`}>
                    <f.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{f.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">{f.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                    {isHindi ? 'खोलें' : 'Open'}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-y border-border/40 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">{t('home.users.title')}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {userGroups.map((g, i) => (
              <div key={i} className="text-center animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <g.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2 font-serif text-xl font-semibold">{g.title}</h3>
                <p className="text-sm text-muted-foreground">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">{t('home.faq.title')}</h2>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-12 text-center text-primary-foreground sm:px-16 sm:py-16">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute left-0 bottom-0 h-48 w-48 rounded-full bg-accent/10 blur-2xl" />
          <h2 className="relative font-serif text-2xl font-semibold sm:text-3xl">
            {isHindi ? 'अपनी रिपोर्ट अभी समझें' : 'Understand Your Report Today'}
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-primary-foreground/80">
            {isHindi
              ? 'नमूना रिपोर्ट से शुरू करें — बिना किसी API कुंजी के।'
              : 'Start with the built-in sample report — no API key needed.'}
          </p>
          <Link href="/analyzer" className="relative inline-block mt-6">
            <Button size="lg" variant="secondary" className="gap-2 focus-ring">
              <FileText className="h-5 w-5" />
              {t('home.hero.cta')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
