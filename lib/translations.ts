/**
 * Translations for the Hindi/English language toggle.
 * Every visible UI string that needs translation lives here.
 * Components read from the LanguageContext which provides `t(key)`.
 */

export type Language = 'en' | 'hi';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.analyzer': 'Report Analyzer',
    'nav.diet': 'Diet Planner',
    'nav.yoga': 'Yoga Planner',
    'nav.ayurveda': 'Ayurveda Guide',
    'nav.tools': 'Tools',
    'nav.profile': 'Health Profile',

    // Disclaimer
    'disclaimer.short':
      'Educational tool only — not a substitute for medical advice. Always consult your doctor.',

    // Home
    'home.hero.badge': 'AI-Powered Wellness Companion',
    'home.hero.title': 'From Lab Report to Wellness Routine — In Plain Language',
    'home.hero.subtitle':
      'Upload your blood report. Understand what every value means. Get personalized diet, yoga, and Ayurvedic guidance built from your actual findings.',
    'home.hero.cta': 'Analyze My Report',
    'home.hero.secondary': 'Explore Features',
    'home.steps.title': 'Report to Routine in Three Steps',
    'home.steps.subtitle': 'A clear path from confusion to confidence',
    'home.features.title': 'Everything You Need to Understand Your Health',
    'home.users.title': 'Who Is AarogyaMitra For?',
    'home.faq.title': 'Frequently Asked Questions',

    // Analyzer
    'analyzer.title': 'Report Analyzer',
    'analyzer.input.paste': 'Paste Report Text',
    'analyzer.input.upload': 'Upload PDF or Photo',
    'analyzer.input.sample': 'Use Sample Report',
    'analyzer.analyze': 'Analyze Report',
    'analyzer.mode': 'Reader Mode',
    'analyzer.mode.patient': 'Patient',
    'analyzer.mode.caregiver': 'Caregiver',
    'analyzer.mode.student': 'Student / Educator',
    'analyzer.understand': 'Do you understand it now?',
    'analyzer.sendToDiet': 'Send to Diet Planner',
    'analyzer.sendToYoga': 'Send to Yoga Planner',
    'analyzer.sendToAyurveda': 'Send to Ayurveda Guide',

    // Tools
    'tools.title': 'Wellness Tools',
    'tools.bmi': 'BMI Gauge',
    'tools.water': 'Water Tracker',
    'tools.streak': 'Yoga Streak',
    'tools.profile': 'Health Profile',
  },
  hi: {
    'nav.home': 'होम',
    'nav.analyzer': 'रिपोर्ट विश्लेषक',
    'nav.diet': 'आहार योजना',
    'nav.yoga': 'योग योजना',
    'nav.ayurveda': 'आयुर्वेद गाइड',
    'nav.tools': 'उपकरण',
    'nav.profile': 'स्वास्थ्य प्रोफ़ाइल',

    'disclaimer.short':
      'केवल शैक्षणिक उपकरण — चिकित्सा सलाह का विकल्प नहीं। हमेशा अपने डॉक्टर से परामर्श करें।',

    'home.hero.badge': 'AI-संचालित स्वास्थ्य साथी',
    'home.hero.title': 'लैब रिपोर्ट से दिनचर्या तक — सरल भाषा में',
    'home.hero.subtitle':
      'अपनी रक्त रिपोर्ट अपलोड करें। हर मान का अर्थ समझें। अपनी वास्तविक निष्कर्षों पर आधारित व्यक्तिगत आहार, योग और आयुर्वेदिक मार्गदर्शन पाएं।',
    'home.hero.cta': 'मेरी रिपोर्ट विश्लेषण करें',
    'home.hero.secondary': 'विशेषताएं देखें',
    'home.steps.title': 'तीन चरणों में रिपोर्ट से दिनचर्या',
    'home.steps.subtitle': 'भ्रम से आत्मविश्वास तक का स्पष्ट मार्ग',
    'home.features.title': 'अपनी सेहत समझने के लिए सब कुछ',
    'home.users.title': 'आरोग्यमित्र किसके लिए है?',
    'home.faq.title': 'अक्सर पूछे जाने वाले प्रश्न',

    'analyzer.title': 'रिपोर्ट विश्लेषक',
    'analyzer.input.paste': 'रिपोर्ट टेक्स्ट पेस्ट करें',
    'analyzer.input.upload': 'PDF या फोटो अपलोड करें',
    'analyzer.input.sample': 'नमूना रिपोर्ट उपयोग करें',
    'analyzer.analyze': 'रिपोर्ट विश्लेषण करें',
    'analyzer.mode': 'पाठक मोड',
    'analyzer.mode.patient': 'रोगी',
    'analyzer.mode.caregiver': 'देखभालकर्ता',
    'analyzer.mode.student': 'छात्र / शिक्षक',
    'analyzer.understand': 'क्या अब आप समझ गए?',
    'analyzer.sendToDiet': 'आहार योजना में भेजें',
    'analyzer.sendToYoga': 'योग योजना में भेजें',
    'analyzer.sendToAyurveda': 'आयुर्वेद गाइड में भेजें',

    'tools.title': 'स्वास्थ्य उपकरण',
    'tools.bmi': 'BMI गेज',
    'tools.water': 'जल ट्रैकर',
    'tools.streak': 'योग स्ट्रीक',
    'tools.profile': 'स्वास्थ्य प्रोफ़ाइल',
  },
};
