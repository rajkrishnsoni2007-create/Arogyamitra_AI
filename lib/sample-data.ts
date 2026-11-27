/**
 * A built-in sample lab report that works WITHOUT the AI.
 * Students and demo users can explore the full flow instantly.
 * The values are realistic but fictional.
 */
export const SAMPLE_REPORT_TEXT = `MEDIX LABORATORY - PATIENT REPORT
Patient: Demo Patient   Age: 34   Sex: Female
Date: 15-Nov-2025

COMPLETE BLOOD COUNT (CBC)
Hemoglobin: 10.2 g/dL   (Ref: 12.0 - 15.0)
RBC Count: 3.9 million/uL   (Ref: 4.0 - 5.2)
WBC Count: 7800 /uL   (Ref: 4000 - 11000)
Platelet Count: 210000 /uL   (Ref: 150000 - 400000)
MCV: 76 fL   (Ref: 80 - 100)

LIPID PROFILE
Total Cholesterol: 232 mg/dL   (Ref: < 200)
LDL Cholesterol: 155 mg/dL   (Ref: < 100)
HDL Cholesterol: 38 mg/dL   (Ref: > 40)
Triglycerides: 195 mg/dL   (Ref: < 150)

FASTING BLOOD SUGAR
Glucose (Fasting): 112 mg/dL   (Ref: 70 - 99)

THYROID PROFILE
TSH: 5.8 uIU/mL   (Ref: 0.4 - 4.0)
T3: 110 ng/dL   (Ref: 80 - 200)
T4: 8.0 ug/dL   (Ref: 5.0 - 12.0)

VITAMIN D
25-OH Vitamin D: 18 ng/mL   (Ref: 30 - 100)`;

/**
 * A pre-built analysis result for the sample report.
 * This is returned immediately (no AI call) when the user
 * clicks "Use Sample Report", so the demo always works.
 */
export const SAMPLE_ANALYSIS = {
  reportTitle: 'Sample Lab Report — Demo Patient',
  summary:
    'This report shows mild anemia (low hemoglobin), high cholesterol and triglycerides, borderline fasting sugar, slightly elevated TSH, and low vitamin D. None of these are emergencies, but several values need attention and a follow-up conversation with your doctor.',
  results: [
    {
      test: 'Hemoglobin',
      value: '10.2',
      unit: 'g/dL',
      referenceRange: '12.0 - 15.0',
      status: 'low' as const,
      plainMeaning:
        'Your hemoglobin is below the normal range, which means your blood carries less oxygen than ideal. This can cause tiredness.',
      learningNote:
        'Hemoglobin is the iron-rich protein in red blood cells that carries oxygen from the lungs to the rest of the body.',
    },
    {
      test: 'RBC Count',
      value: '3.9',
      unit: 'million/uL',
      referenceRange: '4.0 - 5.2',
      status: 'low' as const,
      plainMeaning:
        'Your red blood cell count is slightly below normal, consistent with mild anemia.',
      learningNote:
        'RBC count measures the number of red blood cells per microliter of blood.',
    },
    {
      test: 'WBC Count',
      value: '7800',
      unit: '/uL',
      referenceRange: '4000 - 11000',
      status: 'normal' as const,
      plainMeaning:
        'Your white blood cell count is normal, meaning no sign of active infection from this test.',
      learningNote:
        'WBCs are the immune system cells that fight infection and inflammation.',
    },
    {
      test: 'Platelet Count',
      value: '210000',
      unit: '/uL',
      referenceRange: '150000 - 400000',
      status: 'normal' as const,
      plainMeaning: 'Your platelet count is normal, so blood clotting ability appears adequate.',
      learningNote:
        'Platelets are cell fragments that help blood clot when you get injured.',
    },
    {
      test: 'MCV',
      value: '76',
      unit: 'fL',
      referenceRange: '80 - 100',
      status: 'low' as const,
      plainMeaning:
        'MCV is slightly low, meaning your red blood cells are smaller than usual. This pattern often points to iron-deficiency anemia.',
      learningNote:
        'MCV (Mean Corpuscular Volume) measures the average size of red blood cells.',
    },
    {
      test: 'Total Cholesterol',
      value: '232',
      unit: 'mg/dL',
      referenceRange: '< 200',
      status: 'high' as const,
      plainMeaning:
        'Your total cholesterol is above the recommended level, which increases long-term heart risk.',
      learningNote:
        'Total cholesterol is the sum of all cholesterol types in your blood.',
    },
    {
      test: 'LDL Cholesterol',
      value: '155',
      unit: 'mg/dL',
      referenceRange: '< 100',
      status: 'high' as const,
      plainMeaning:
        'LDL ("bad cholesterol") is high. This is the type that can build up in artery walls and raise heart-disease risk.',
      learningNote:
        'LDL (Low-Density Lipoprotein) carries cholesterol to tissues; excess deposits in arteries form plaque.',
    },
    {
      test: 'HDL Cholesterol',
      value: '38',
      unit: 'mg/dL',
      referenceRange: '> 40',
      status: 'borderline' as const,
      plainMeaning:
        'HDL ("good cholesterol") is slightly below the protective level. HDL helps remove cholesterol from the blood.',
      learningNote:
        'HDL (High-Density Lipoprotein) transports cholesterol away from arteries to the liver for disposal.',
    },
    {
      test: 'Triglycerides',
      value: '195',
      unit: 'mg/dL',
      referenceRange: '< 150',
      status: 'high' as const,
      plainMeaning:
        'Triglycerides (blood fats from food) are high, often linked to sugar, refined carbs, and alcohol.',
      learningNote:
        'Triglycerides are the main form of fat in the body, stored from excess calories.',
    },
    {
      test: 'Fasting Blood Sugar',
      value: '112',
      unit: 'mg/dL',
      referenceRange: '70 - 99',
      status: 'borderline' as const,
      plainMeaning:
        'Your fasting sugar is above normal but below the diabetes threshold. This is called impaired fasting glucose — a warning sign.',
      learningNote:
        'Fasting blood sugar measures glucose after 8+ hours without food. 100-125 mg/dL is prediabetes range.',
    },
    {
      test: 'TSH',
      value: '5.8',
      unit: 'uIU/mL',
      referenceRange: '0.4 - 4.0',
      status: 'high' as const,
      plainMeaning:
        'TSH is slightly elevated, which may suggest an underactive thyroid (hypothyroidism). Your doctor may want to repeat the test.',
      learningNote:
        'TSH (Thyroid Stimulating Hormone) is produced by the pituitary; high TSH usually means the thyroid is underproducing hormones.',
    },
    {
      test: 'T3',
      value: '110',
      unit: 'ng/dL',
      referenceRange: '80 - 200',
      status: 'normal' as const,
      plainMeaning: 'T3 is normal.',
      learningNote: 'T3 (triiodothyronine) is the active thyroid hormone.',
    },
    {
      test: 'T4',
      value: '8.0',
      unit: 'ug/dL',
      referenceRange: '5.0 - 12.0',
      status: 'normal' as const,
      plainMeaning: 'T4 is normal.',
      learningNote: 'T4 (thyroxine) is the main hormone produced by the thyroid gland.',
    },
    {
      test: 'Vitamin D (25-OH)',
      value: '18',
      unit: 'ng/mL',
      referenceRange: '30 - 100',
      status: 'low' as const,
      plainMeaning:
        'Your vitamin D is low. This is common and can contribute to fatigue, bone pain, and low mood.',
      learningNote:
        'Vitamin D helps the body absorb calcium and supports immune function; it is made in the skin upon sun exposure.',
    },
  ],
  attentionCards: [
    {
      title: 'High LDL & Triglycerides',
      severity: 'moderate' as const,
      detail:
        'Your bad cholesterol and triglycerides are both elevated. This combination raises long-term heart risk and is often improved with dietary changes and regular movement. Discuss with your doctor whether a repeat test or further work-up is needed.',
      relatedTests: ['LDL Cholesterol', 'Triglycerides', 'Total Cholesterol'],
    },
    {
      title: 'Mild Anemia (Low Hemoglobin + MCV)',
      severity: 'moderate' as const,
      detail:
        'Low hemoglobin with low MCV often suggests iron-deficiency anemia. Your doctor may check serum iron and ferritin. Including iron-rich foods and vitamin C (which helps iron absorption) may help.',
      relatedTests: ['Hemoglobin', 'MCV', 'RBC Count'],
    },
    {
      title: 'Borderline Fasting Sugar',
      severity: 'info' as const,
      detail:
        'Fasting sugar of 112 mg/dL falls in the prediabetes range. Reducing refined sugar, eating more fiber, and daily walking can help bring it back to normal. Ask your doctor about an HbA1c test.',
      relatedTests: ['Fasting Blood Sugar'],
    },
    {
      title: 'Slightly Elevated TSH',
      severity: 'info' as const,
      detail:
        'A TSH of 5.8 may indicate mild hypothyroidism, but a single reading is not enough to diagnose. Your doctor may repeat the test and check free T4 before deciding anything.',
      relatedTests: ['TSH', 'T4'],
    },
    {
      title: 'Low Vitamin D',
      severity: 'info' as const,
      detail:
        'Vitamin D of 18 ng/mL is below normal. Safe sun exposure and vitamin-D-rich foods help. Your doctor may suggest a supplement — confirm the dose with them.',
      relatedTests: ['Vitamin D (25-OH)'],
    },
  ],
  foodDirection: [
    'Add iron-rich foods: cooked leafy greens, lentils, sesame seeds, jaggery in moderation.',
    'Pair iron foods with vitamin C (lemon, tomatoes, amla) to boost absorption.',
    'Reduce refined sugar and refined flour to help triglycerides and fasting sugar.',
    'Include soluble fiber: oats, beans, apples, flaxseeds — helps lower LDL.',
    'Choose healthy fats: nuts, seeds, olive or mustard oil instead of fried foods.',
    'Get safe morning sun (15-20 min) for vitamin D; include fortified foods if available.',
  ],
  movementDirection: [
    'Aim for 30 minutes of brisk walking 5 days a week — helps cholesterol, sugar, and mood.',
    'Add 2-3 sessions of strength training per week (bodyweight squats, push-ups against wall).',
    'Include gentle yoga: Surya Namaskar at a slow pace, Bhujangasana, and Paschimottanasana.',
    'Avoid very strenuous exercise if you feel dizzy or very fatigued from anemia until your doctor advises.',
  ],
  doctorQuestions: [
    {
      question: 'Should I get a serum ferritin test to confirm iron-deficiency anemia?',
      reason: 'Low hemoglobin with low MCV suggests iron deficiency, but ferritin confirms it.',
    },
    {
      question: 'My TSH is 5.8 — should I repeat the test or check free T4 before any treatment?',
      reason: 'A single borderline TSH is often rechecked before diagnosing hypothyroidism.',
    },
    {
      question: 'Should I get an HbA1c test given my fasting sugar is 112?',
      reason: 'HbA1c shows average sugar over 3 months and can confirm prediabetes.',
    },
    {
      question: 'What dose of vitamin D supplement would be right for me?',
      reason: 'Vitamin D deficiency needs dosing guidance from your doctor based on severity.',
    },
    {
      question: 'Given my lipid numbers, should I check ApoB or an LDL-P test?',
      reason: 'These give a deeper picture of cardiovascular risk than LDL alone.',
    },
  ],
  glossary: [
    { term: 'Hemoglobin', definition: 'Iron-rich protein in red blood cells that carries oxygen.' },
    { term: 'MCV', definition: 'Mean Corpuscular Volume — average size of red blood cells.' },
    { term: 'LDL', definition: 'Low-Density Lipoprotein — "bad cholesterol" that can deposit in arteries.' },
    { term: 'HDL', definition: 'High-Density Lipoprotein — "good cholesterol" that clears cholesterol from blood.' },
    { term: 'Triglycerides', definition: 'A type of fat in the blood, raised by excess calories, sugar, and alcohol.' },
    { term: 'TSH', definition: 'Thyroid Stimulating Hormone — pituitary hormone that regulates the thyroid.' },
    { term: 'Fasting Glucose', definition: 'Blood sugar measured after 8+ hours of fasting.' },
    { term: 'Vitamin D', definition: 'A fat-soluble vitamin made in the skin on sun exposure; vital for bones and immunity.' },
    { term: 'Prediabetes', definition: 'Fasting sugar 100-125 mg/dL — higher than normal but not yet diabetes.' },
  ],
  hasUrgentFindings: false,
};

export const EMERGENCY_KEYWORDS = [
  'chest pain',
  'chest pressure',
  'difficulty breathing',
  'shortness of breath',
  'stroke',
  'face drooping',
  'arm weakness',
  'speech difficulty',
  'severe bleeding',
  'unconscious',
  'fainting',
  'severe pain',
];

export const MAX_INPUT_LENGTH = 500;
export const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3 MB
