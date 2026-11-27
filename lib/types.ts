/**
 * Shared types used across the AarogyaMitra AI app.
 * Keeping these in one place makes it easy for students
 * to see the shape of data that flows between components.
 */

// --- Report Analyzer types ---

export type ReaderMode = 'patient' | 'caregiver' | 'student';

// One row in the lab results table
export interface LabResult {
  test: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: 'normal' | 'borderline' | 'high' | 'low';
  plainMeaning: string;
  // Only in student mode: extra terminology note
  learningNote?: string;
}

// A card highlighting something that needs attention
export interface AttentionCard {
  title: string;
  severity: 'info' | 'moderate' | 'urgent';
  detail: string;
  relatedTests: string[];
}

// Glossary entry for the plain-language glossary
export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface DoctorQuestion {
  question: string;
  reason: string;
}

export interface AnalysisResult {
  reportTitle: string;
  results: LabResult[];
  attentionCards: AttentionCard[];
  foodDirection: string[];
  movementDirection: string[];
  doctorQuestions: DoctorQuestion[];
  glossary: GlossaryEntry[];
  hasUrgentFindings: boolean;
  urgentMessage?: string;
  // AI-generated summary paragraph
  summary: string;
}

// --- Diet Planner types ---

export interface Meal {
  name: string; // Breakfast, Lunch, etc.
  items: string[];
  calories: string;
  notes: string;
}

export interface DayPlan {
  day: string;
  meals: Meal[];
  hydrationTip: string;
}

export interface DietPlan {
  title: string;
  days: DayPlan[];
  generalTips: string[];
}

// --- Yoga Planner types ---

export interface YogaPose {
  name: string;
  sanskritName: string;
  type: 'asana' | 'pranayama';
  benefits: string[];
  steps: string[];
  durationSeconds: number;
  precautions: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface YogaPlan {
  title: string;
  poses: YogaPose[];
  warmUpNote: string;
  coolDownNote: string;
}

// --- Ayurveda Guide types ---

export interface AyurvedaFood {
  category: string;
  doshaBalance: 'vata' | 'pitta' | 'kapha' | 'all';
  foods: string[];
  avoid: string[];
}

export interface AyurvedaRoutine {
  time: string;
  activity: string;
  benefit: string;
}

export interface AyurvedaHerb {
  name: string;
  use: string;
  caution: string;
}

export interface AyurvedaSupplement {
  name: string;
  matchesFinding: string;
  caution: string;
}

export interface AyurvedaGuide {
  dosha: string;
  foods: AyurvedaFood[];
  routine: AyurvedaRoutine[];
  herbs: AyurvedaHerb[];
  supplements: AyurvedaSupplement[];
}

// --- Health Profile (stored in localStorage) ---

export interface HealthProfile {
  name: string;
  age: string;
  sex: 'male' | 'female' | 'other' | '';
  heightCm: string;
  weightKg: string;
  dietType: 'vegetarian' | 'vegan' | 'non-vegetarian' | 'eggetarian' | '';
  allergies: string;
  goal: string;
  conditions: string;
  medications: string;
  pregnancyStatus: 'none' | 'pregnant' | 'breastfeeding' | '';
  dosha: 'vata' | 'pitta' | 'kapha' | 'unknown' | '';
}

// --- Chatbot types ---

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
