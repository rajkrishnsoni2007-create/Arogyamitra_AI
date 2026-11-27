/**
 * Single API route that calls the Google Gemini API.
 * The frontend sends a "feature" field to choose which prompt
 * to use. The API key stays on the server — it is never
 * exposed to the browser.
 *
 * Route: POST /api/ai
 * Body: { feature, ...feature-specific fields }
 * Response: { ok: true, data: {...} } or { ok: false, error: "..." }
 */

import { NextRequest, NextResponse } from 'next/server';
import { callGemini, extractJson } from '@/lib/ai-client';
import {
  buildAnalyzerPrompt,
  buildDietPrompt,
  buildYogaPrompt,
  buildAyurvedaPrompt,
  buildChatPrompt,
} from '@/lib/ai-prompts';
import { MAX_INPUT_LENGTH, MAX_FILE_SIZE, EMERGENCY_KEYWORDS } from '@/lib/sample-data';
import type { HealthProfile, ReaderMode } from '@/lib/types';

// Force this route to be dynamic (server-side, never cached)
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Could not read the request. Please try again.' },
      { status: 400 }
    );
  }

  const feature = body.feature as string;

  try {
    switch (feature) {
      case 'analyze': {
        const reportText = (body.reportText as string) || '';
        const mode = (body.mode as ReaderMode) || 'patient';
        const profile = (body.profile as HealthProfile) || null;

        if (!reportText.trim()) {
          return NextResponse.json(
            { ok: false, error: 'Please paste or upload a report first.' },
            { status: 400 }
          );
        }
        if (reportText.length > 20000) {
          return NextResponse.json(
            { ok: false, error: 'The report text is too long. Please paste a shorter report.' },
            { status: 400 }
          );
        }

        const prompt = buildAnalyzerPrompt(reportText, mode, profile);
        const raw = await callGemini(prompt);
        const data = extractJson(raw);
        return NextResponse.json({ ok: true, data });
      }

      case 'diet': {
        const findings = (body.findings as string) || '';
        const profile = (body.profile as HealthProfile) || null;

        const prompt = buildDietPrompt(findings, profile);
        const raw = await callGemini(prompt);
        const data = extractJson(raw);
        return NextResponse.json({ ok: true, data });
      }

      case 'yoga': {
        const findings = (body.findings as string) || '';
        const profile = (body.profile as HealthProfile) || null;

        const prompt = buildYogaPrompt(findings, profile);
        const raw = await callGemini(prompt);
        const data = extractJson(raw);
        return NextResponse.json({ ok: true, data });
      }

      case 'ayurveda': {
        const dosha = (body.dosha as string) || '';
        const findings = (body.findings as string) || '';
        const profile = (body.profile as HealthProfile) || null;

        const prompt = buildAyurvedaPrompt(dosha, findings, profile);
        const raw = await callGemini(prompt);
        const data = extractJson(raw);
        return NextResponse.json({ ok: true, data });
      }

      case 'chat': {
        const question = (body.question as string) || '';
        const history = (body.history as { role: 'user' | 'assistant'; content: string }[]) || [];
        const profile = (body.profile as HealthProfile) || null;

        if (!question.trim()) {
          return NextResponse.json(
            { ok: false, error: 'Please type a question first.' },
            { status: 400 }
          );
        }
        if (question.length > MAX_INPUT_LENGTH) {
          return NextResponse.json(
            { ok: false, error: `Please keep your question under ${MAX_INPUT_LENGTH} characters.` },
            { status: 400 }
          );
        }

        // Emergency keyword check — only for chat (not pasted reports)
        const lowerQ = question.toLowerCase();
        const hasEmergency = EMERGENCY_KEYWORDS.some((kw) => lowerQ.includes(kw));
        if (hasEmergency) {
          return NextResponse.json({
            ok: true,
            data: {
              reply:
                'This sounds serious. Please seek medical help immediately or call your local emergency number (108 in India, 911 in the US). Do not wait for an AI response.',
            },
          });
        }

        const prompt = buildChatPrompt(question, history, profile);
        const raw = await callGemini(prompt);
        // Chat returns plain text, not JSON
        return NextResponse.json({ ok: true, data: { reply: raw.trim() } });
      }

      default:
        return NextResponse.json(
          { ok: false, error: 'Unknown feature requested.' },
          { status: 400 }
        );
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
