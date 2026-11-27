/**
 * Gemini AI client helper.
 * This runs ONLY on the server (in the API route).
 * The API key is read from environment variables and never
 * sent to the browser.
 */

// Read model from env, fall back to a sensible default.
// GEMINI_MODEL is set in .env.local — never hardcode the key.
const configuredModel = process.env.GEMINI_MODEL?.trim();
const MODEL = configuredModel && configuredModel !== 'gemini-1.5-flash'
  ? configuredModel.replace(/^models\//, '')
  : 'gemini-3.5-flash-lite';
const API_KEY = process.env.GEMINI_API_KEY;

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: { message?: string };
}

/**
 * Calls the Google Gemini API with a text prompt and
 * returns the text response. Throws a friendly Error
 * with a message suitable for showing to users.
 */
export async function callGemini(prompt: string): Promise<string> {
  if (!API_KEY) {
    throw new Error(
      'AI service is not configured. Add GEMINI_API_KEY to .env.local to enable AI features. The sample report still works without it.'
    );
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

  // Gemini expects a specific JSON body structure
  const body = {
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 8192,
    },
  };

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Could not reach the AI service. Check your internet connection and try again.');
  }

  // Handle rate limiting (429) with a friendly message
  if (response.status === 429) {
    throw new Error('The AI service is busy right now (rate limit). Please wait a minute and try again.');
  }

  if (response.status === 400 || response.status === 401 || response.status === 403) {
    throw new Error('The AI service rejected the request. Please check that GEMINI_API_KEY is valid.');
  }

  if (!response.ok) {
    let providerMessage = '';
    try {
      const errorData = (await response.json()) as GeminiResponse;
      providerMessage = errorData.error?.message || '';
    } catch {
      providerMessage = '';
    }

    if (response.status === 404) {
      throw new Error(`The selected Gemini model (${MODEL}) is unavailable for this API key. Update GEMINI_MODEL to gemini-3.5-flash-lite and try again.${providerMessage ? ` Details: ${providerMessage}` : ''}`);
    }

    throw new Error(`The AI service returned an error (status ${response.status}).${providerMessage ? ` ${providerMessage}` : ' Please try again.'}`);
  }

  const data: GeminiResponse = await response.json();

  if (data.error) {
    throw new Error(`AI service error: ${data.error.message || 'Unknown error'}`);
  }

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('The AI returned an empty response. Please try rephrasing your input.');
  }

  return text;
}

/**
 * Extracts a JSON object from the AI's text response.
 * Gemini sometimes wraps JSON in ```json blocks or adds
 * extra text, so we find the first { and last } and parse
 * what's between them.
 */
export function extractJson<T>(text: string): T {
  // Try direct parse first
  try {
    return JSON.parse(text) as T;
  } catch {
    // Not pure JSON — try to extract
  }

  // Remove markdown code fences if present
  const cleaned = text.replace(/```json\s*/g, '').replace(/```\s*/g, '');

  // Find the first { and the matching last }
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    throw new Error('Could not read the AI response. Please try again.');
  }

  const jsonStr = cleaned.slice(firstBrace, lastBrace + 1);
  try {
    return JSON.parse(jsonStr) as T;
  } catch {
    throw new Error('The AI response was not in the expected format. Please try again.');
  }
}