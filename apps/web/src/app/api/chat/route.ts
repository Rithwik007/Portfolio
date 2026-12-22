import type { NextRequest } from 'next/server';
import { chatRequestSchema } from '@portfolio/content';
import { buildSystemPrompt } from '@/lib/assistant-prompt';
import { clientIp, isSameOrigin, jsonError, readJson } from '@/lib/http';
import { rateLimit } from '@/lib/rate-limit';

export const maxDuration = 30;

// Gemini's OpenAI-compatible endpoint (Google AI Studio key).
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const SYSTEM_PROMPT = buildSystemPrompt();

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return jsonError('Forbidden.', 403);

  const limited = rateLimit('chat', clientIp(req), { limit: 15, windowMs: 5 * 60_000 });
  if (!limited.ok) {
    return jsonError('You are sending messages too quickly. Please wait a moment.', 429, {
      'Retry-After': String(limited.retryAfter),
    });
  }

  const parsed = chatRequestSchema.safeParse(await readJson(req));
  if (!parsed.success) return jsonError('Invalid chat request.', 400);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('[chat] GEMINI_API_KEY is not set');
    return jsonError('The assistant is not available right now.', 503);
  }

  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;

  let upstream: Response;
  try {
    upstream = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        stream: true,
        temperature: 0.5,
        max_tokens: 1024,
        reasoning_effort: 'low',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...parsed.data.messages],
      }),
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(25_000)]),
    });
  } catch (err) {
    console.error('[chat] upstream request failed:', err instanceof Error ? err.message : err);
    return jsonError('The assistant is not available right now.', 502);
  }

  if (!upstream.ok || !upstream.body) {
    // Log the provider's reason server-side only; never forward it to visitors.
    console.error('[chat] Gemini error', upstream.status, (await upstream.text().catch(() => '')).slice(0, 500));
    return upstream.status === 429
      ? jsonError('The assistant is busy. Please try again in a minute.', 429)
      : jsonError('The assistant is not available right now.', 502);
  }

  // Convert the provider's SSE stream into a plain text stream of answer tokens.
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const reader = upstream.body.getReader();
  let buffer = '';

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            controller.close();
            return;
          }
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          let emitted = false;
          for (const line of lines) {
            const data = line.startsWith('data:') ? line.slice(5).trim() : '';
            if (!data || data === '[DONE]') continue;
            try {
              const text: unknown = JSON.parse(data)?.choices?.[0]?.delta?.content;
              if (typeof text === 'string' && text) {
                controller.enqueue(encoder.encode(text));
                emitted = true;
              }
            } catch {
              // Ignore keep-alive or partial lines.
            }
          }
          if (emitted) return;
        }
      } catch (err) {
        console.error('[chat] stream error:', err instanceof Error ? err.message : err);
        controller.error(err);
      }
    },
    cancel() {
      void reader.cancel();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
