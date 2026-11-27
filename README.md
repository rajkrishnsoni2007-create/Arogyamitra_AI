# AarogyaMitra AI

**From Lab Report to Wellness Routine — In Plain Language**

AarogyaMitra AI is an AI-powered health companion that helps people understand their lab reports and build personalized diet, yoga, and Ayurvedic wellness routines. It is built as an academic project for a Prompt Engineering course using Next.js and the Google Gemini API.

---

## Objectives

- Help patients and caregivers understand lab reports in plain language
- Provide personalized diet, yoga, and Ayurvedic guidance based on actual report findings — not generic advice
- Offer three reader modes: Patient, Caregiver, and Student/Health Educator
- Keep all user data in the browser (localStorage) — no database required
- Maintain strict safety rules: no diagnosing, no prescribing, no doses

---

## Features

### 1. Report Analyzer (Core Feature)
- **Input**: Pasted text, PDF/photo upload, or a built-in sample report that works without any AI key
- **Reader modes**: Patient (simple words), Caregiver (practical tips), Student (terminology + learning notes)
- **Output**:
  - Colour-coded results table (value, unit, reference range, status: normal/borderline/high/low, plain meaning)
  - "What needs attention" cards with severity levels
  - Food and movement direction
  - Questions for the doctor
  - Glossary of medical terms
  - Urgent banner for markedly abnormal values
  - 1–5 "do you understand it now?" rating
- **Buttons** to send abnormal findings to the Diet, Yoga, and Ayurveda planners

### 2. Diet Planner
- 7-day meal plan browsable day by day as meal cards
- Uses the user's condition, diet type, allergies, goal, and report findings
- Print view shows the entire week

### 3. Yoga Planner
- Traditional asanas and pranayama with benefits, steps, duration, and precautions
- Countdown timer on each pose (play/pause/reset)
- Safe pose choices based on report findings (e.g., no inversions for high BP)
- "Mark today's yoga as done" button that feeds the streak tracker

### 4. Ayurveda Guide
- Dosha-aware food (ahara) and daily routine (dinacharya) first
- Then common kitchen herbs, each with a caution
- Then basic supplements (vitamin D, B12, iron, omega-3) matched to lab findings, with "confirm with your doctor"
- Herbs/supplements hidden for pregnant, breastfeeding, or under-18 users
- Herb-drug interaction warning when the user lists medicines

### 5. AI Chatbot
- Floating widget on every page
- Calls the Gemini API — no predefined replies
- Quick-question buttons, voice input (SpeechRecognition API)
- Hindi/English support
- Emergency keyword detection

### 6. Tools
- **BMI Gauge**: Visual gauge with category labels
- **Water Tracker**: 8 tappable glasses per day, resets daily
- **Yoga Streak**: 7-day chart showing completed days, current streak count
- **Health Profile**: Saves to localStorage, pre-fills diet/yoga/Ayurveda forms

### 7. Interface
- Home page with hero, "report to routine in three steps", clickable feature cards, "who it is for", and FAQ sections
- Dark mode toggle (next-themes)
- Hindi/English language toggle
- PDF download via browser print
- Loading skeletons
- Fully mobile responsive with scrollable tabs on phones
- Deep forest green + turmeric accent palette on pale green-white background
- Fraunces (serif) for headings, Source Sans 3 (sans) for body

---

## Target Users

| User | Description |
|------|-------------|
| **Patients** | People holding a lab report who want to understand their results |
| **Caregivers** | Family members managing a loved one's care |
| **Students & Educators** | Health-science students learning how reports are structured and explained |

---

## Safety Design

- **Never diagnoses** — explains only
- **Never gives medicine doses**
- **Never recommends** prescription drugs, antibiotics, steroids, or insulin
- **Never advises** changing or stopping a medicine
- **Never suggests** rasa-shastra, bhasma, or metal-based preparations
- **Uses only values present in the report** — never invents data
- **States that evidence for Ayurveda varies**
- **Pregnant/breastfeeding/under-18**: food and lifestyle advice only, no herbs or supplements
- **Listed medicines** trigger a herb-drug interaction warning
- **Emergency keywords** (chest pain, breathing trouble, stroke signs, severe bleeding) show "Seek medical help immediately"
- **Disclaimer** on every page; **privacy note** on the report page

---

## Technology Stack

- **Next.js 14** (App Router) with TypeScript
- **Tailwind CSS** with custom design tokens
- **shadcn/ui** component library
- **Google Gemini API** (via a single server-side API route)
- **localStorage** for profile, water, and yoga streak data (no database)
- **Lucide React** for icons
- **next-themes** for dark mode

---

## Project Structure

```
aarogyamitra-ai/
├── app/
│   ├── api/ai/route.ts       # Single API route calling Gemini
│   ├── analyzer/page.tsx     # Report Analyzer
│   ├── diet/page.tsx         # Diet Planner
│   ├── yoga/page.tsx         # Yoga Planner
│   ├── ayurveda/page.tsx     # Ayurveda Guide
│   ├── tools/page.tsx        # BMI, Water, Streak, Profile
│   ├── globals.css           # Design tokens + global styles
│   ├── layout.tsx            # Root layout (fonts, providers, header, footer)
│   └── page.tsx              # Home page
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── chatbot-widget.tsx    # Floating AI chat
│   ├── disclaimer-bar.tsx    # Top disclaimer banner
│   ├── language-provider.tsx # Hindi/English context
│   ├── language-toggle.tsx   # Language switch button
│   ├── site-footer.tsx       # Footer
│   ├── site-header.tsx       # Navigation bar
│   ├── status-badge.tsx      # Colour-coded status badges
│   ├── theme-provider.tsx    # Dark mode provider
│   └── theme-toggle.tsx      # Dark mode button
├── hooks/
│   └── use-toast.ts          # Toast notifications
├── lib/
│   ├── ai-client.ts          # Gemini API caller + JSON extractor
│   ├── ai-prompts.ts         # Prompt templates for each feature
│   ├── sample-data.ts        # Built-in sample report (no AI needed)
│   ├── storage.ts            # localStorage helpers
│   ├── translations.ts       # Hindi/English strings
│   ├── types.ts              # Shared TypeScript types
│   └── utils.ts              # cn() helper
├── .env.example              # Environment variable template
├── tailwind.config.ts        # Design tokens (colors, fonts, animations)
└── package.json
```

---

## How Frontend, API Route, and Gemini Connect

```
Browser (React components)
    │
    │  fetch('/api/ai', { feature: 'analyze', reportText, mode, profile })
    │
    ▼
API Route (app/api/ai/route.ts)
    │
    │  1. Reads the "feature" field to choose a prompt template
    │  2. Builds the full prompt using ai-prompts.ts
    │  3. Calls callGemini(prompt) from ai-client.ts
    │  4. The API key is read from process.env.GEMINI_API_KEY
    │     — it never leaves the server, never goes to the browser
    │  5. Parses the JSON response with extractJson()
    │
    ▼
Google Gemini API
    │
    │  Returns structured JSON (or plain text for chat)
    │
    ▼
API Route sends { ok: true, data: {...} } back to the browser
    │
    ▼
React component renders the data as tables, cards, and lists
```

The API key lives only in `.env.local` on the server. The browser never sees it. All AI responses are structured JSON that the UI renders into tables and cards.

---

## Prompt Templates

All prompt templates are in `lib/ai-prompts.ts`. Each template:
1. Starts with a **safety preamble** (no diagnosing, no doses, no prescriptions, etc.)
2. Includes the user's profile summary (age, diet, allergies, conditions, medicines)
3. Specifies the exact JSON structure to return
4. Lists feature-specific rules

| Feature | Template Function | Output |
|---------|------------------|--------|
| Report Analyzer | `buildAnalyzerPrompt()` | `AnalysisResult` JSON |
| Diet Planner | `buildDietPrompt()` | `DietPlan` JSON (7 days) |
| Yoga Planner | `buildYogaPrompt()` | `YogaPlan` JSON (poses with timers) |
| Ayurveda Guide | `buildAyurvedaPrompt()` | `AyurvedaGuide` JSON |
| Chatbot | `buildChatPrompt()` | Plain-text reply |

---

## Running Locally (Windows / VS Code)

### Step 1: Install Node.js
Download from https://nodejs.org (LTS version) and install.

### Step 2: Open the project in VS Code
1. Open VS Code
2. **File → Open Folder** → select the project folder
3. Open the terminal: **Terminal → New Terminal** (or press ``Ctrl+` ``)

### Step 3: Fix PowerShell execution policy (if needed)
If you get a "running scripts is disabled" error, run:
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```
Type `Y` when prompted.

### Step 4: Install dependencies
```bash
npm install
```

### Step 5: Set up environment variables
1. Copy `.env.example` to `.env.local`
2. Get a free Gemini API key from https://aistudio.google.com
3. Paste your key into `.env.local`:
```
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

### Step 6: Run the development server
```bash
npm run dev
```
Open http://localhost:3000 in your browser.

> The built-in sample report works without an API key. AI features require the key.

---

## Deploying on Vercel

1. Push your code to GitHub
2. Go to https://vercel.com and sign in with GitHub
3. Click **Add New → Project** and import your repository
4. In the **Environment Variables** section, add:
   - `GEMINI_API_KEY` = your API key
   - `GEMINI_MODEL` = `gemini-1.5-flash`
5. Click **Deploy**
6. Your app will be live at `https://your-project.vercel.app`

---

## Screenshots

_Add screenshots here after running the app:_

1. **Home Page** — Hero section with "Report to Routine in Three Steps"
2. **Report Analyzer** — Colour-coded results table and attention cards
3. **Diet Planner** — 7-day meal plan cards
4. **Yoga Planner** — Pose cards with countdown timers
5. **Ayurveda Guide** — Dosha-aware food and dinacharya tabs
6. **Tools** — BMI gauge, water tracker, yoga streak chart
7. **Chatbot** — Floating widget with quick questions
8. **Dark Mode** — Full dark theme

---

## Prompt Log

_During your viva or presentation, log the prompts you tested and their outputs here:_

| Date | Feature | Input | Prompt Summary | Output Quality | Notes |
|------|---------|-------|---------------|----------------|-------|
| | Analyzer | Sample report | Patient mode, plain language | | |
| | Diet | High cholesterol findings | Vegetarian, no allergies | | |
| | Yoga | High BP findings | Beginner, age 55 | | |
| | Ayurveda | Pitta dosha | Low iron, high triglycerides | | |
| | Chat | "What should I eat for high cholesterol?" | | | |

---

## License

This is an academic project for a Prompt Engineering course. Not for medical use.