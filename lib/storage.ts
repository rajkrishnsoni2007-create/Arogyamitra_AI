/**
 * Helpers for saving and loading data from the browser's localStorage.
 * Used for the health profile, water tracker, and yoga streak —
 * no database needed, all data stays on the user's device.
 */

import type { HealthProfile } from './types';

const KEYS = {
  profile: 'aarogya_profile',
  water: 'aarogya_water', // { date: 'YYYY-MM-DD', glasses: number }
  streak: 'aarogya_yoga_streak', // { dates: ['YYYY-MM-DD', ...] }
  findings: 'aarogya_findings', // abnormal findings string to pass to planners
  analysis: 'aarogya_last_analysis', // last analysis result JSON
  language: 'aarogya_language',
} as const;

function isBrowser() {
  return typeof window !== 'undefined';
}

// ---- Health Profile ----

export function getProfile(): HealthProfile {
  if (!isBrowser()) return emptyProfile();
  try {
    const raw = localStorage.getItem(KEYS.profile);
    return raw ? { ...emptyProfile(), ...JSON.parse(raw) } : emptyProfile();
  } catch {
    return emptyProfile();
  }
}

export function saveProfile(profile: HealthProfile): void {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.profile, JSON.stringify(profile));
}

export function emptyProfile(): HealthProfile {
  return {
    name: '',
    age: '',
    sex: '',
    heightCm: '',
    weightKg: '',
    dietType: '',
    allergies: '',
    goal: '',
    conditions: '',
    medications: '',
    pregnancyStatus: 'none',
    dosha: 'unknown',
  };
}

// ---- Water Tracker ----

interface WaterData {
  date: string;
  glasses: number;
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getWater(): WaterData {
  if (!isBrowser()) return { date: todayStr(), glasses: 0 };
  try {
    const raw = localStorage.getItem(KEYS.water);
    if (!raw) return { date: todayStr(), glasses: 0 };
    const data: WaterData = JSON.parse(raw);
    // Reset if it's a new day
    if (data.date !== todayStr()) return { date: todayStr(), glasses: 0 };
    return data;
  } catch {
    return { date: todayStr(), glasses: 0 };
  }
}

export function setWater(glasses: number): void {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.water, JSON.stringify({ date: todayStr(), glasses }));
}

// ---- Yoga Streak ----

interface StreakData {
  dates: string[];
}

export function getStreak(): StreakData {
  if (!isBrowser()) return { dates: [] };
  try {
    const raw = localStorage.getItem(KEYS.streak);
    return raw ? JSON.parse(raw) : { dates: [] };
  } catch {
    return { dates: [] };
  }
}

export function markYogaDoneToday(): void {
  if (!isBrowser()) return;
  const data = getStreak();
  const today = todayStr();
  if (!data.dates.includes(today)) {
    data.dates.push(today);
    // Keep only last 30 days
    data.dates = data.dates.slice(-30);
    localStorage.setItem(KEYS.streak, JSON.stringify(data));
  }
}

export function undoYogaToday(): void {
  if (!isBrowser()) return;
  const data = getStreak();
  const today = todayStr();
  data.dates = data.dates.filter((d) => d !== today);
  localStorage.setItem(KEYS.streak, JSON.stringify(data));
}

export function getCurrentStreak(): number {
  const data = getStreak();
  if (data.dates.length === 0) return 0;
  const today = todayStr();
  const sorted = [...data.dates].sort();
  // Check if today or yesterday is in the list
  if (!sorted.includes(today)) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (!sorted.includes(yesterday.toISOString().slice(0, 10))) return 0;
  }
  let streak = 0;
  let checkDate = new Date();
  // If today not done, start from yesterday
  if (!sorted.includes(today)) {
    checkDate.setDate(checkDate.getDate() - 1);
  }
  while (sorted.includes(checkDate.toISOString().slice(0, 10))) {
    streak++;
    checkDate.setDate(checkDate.getDate() - 1);
  }
  return streak;
}

// ---- Findings (passed from analyzer to planners) ----

export function saveFindings(findings: string): void {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.findings, findings);
}

export function getFindings(): string {
  if (!isBrowser()) return '';
  try {
    return localStorage.getItem(KEYS.findings) || '';
  } catch {
    return '';
  }
}

// ---- Last analysis result ----

export function saveAnalysis(result: unknown): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(KEYS.analysis, JSON.stringify(result));
  } catch {
    // result may be too large; ignore
  }
}

export function getAnalysis<T>(): T | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(KEYS.analysis);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// ---- Language ----

export function getStoredLanguage(): 'en' | 'hi' | null {
  if (!isBrowser()) return null;
  try {
    return (localStorage.getItem(KEYS.language) as 'en' | 'hi') || null;
  } catch {
    return null;
  }
}

export function setStoredLanguage(lang: 'en' | 'hi'): void {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.language, lang);
}
