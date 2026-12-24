/**
 * Contact API Route — Rayen Mkadmini Portfolio
 *
 * Server-side contact form handling with:
 * - Strict Zod v4 input validation (length bounds + honeypot)
 * - Persistent rate limiting via Upstash Redis REST API when configured
 *   (falls back to bounded in-memory window for local/dev single-instance use)
 * - Optional Resend HTTP email delivery when RESEND_API_KEY is configured
 * - Zero PII logging
 */

import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  subject: z.string().trim().min(5).max(200),
  message: z.string().trim().min(50).max(5000),
  honeypot: z.string().max(0).optional(),
});

const RATE_LIMIT_WINDOW_SEC = 15 * 60; // 15 minutes
const RATE_LIMIT_MAX = 5; // 5 requests per window
const MEMORY_MAX_KEYS = 5000;

const memoryRateLimit = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  return forwarded?.split(',')[0]?.trim() || realIp || 'unknown';
}

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function checkRateLimit(ip: string): Promise<boolean> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Persistent serverless rate limiting when Upstash Redis REST env vars are provided
  if (redisUrl && redisToken) {
    try {
      const key = `rl:contact:${ip}`;
      const res = await fetch(`${redisUrl}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redisToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['INCR', key],
          ['EXPIRE', key, RATE_LIMIT_WINDOW_SEC, 'NX'],
        ]),
        cache: 'no-store',
      });

      if (res.ok) {
        const data = (await res.json()) as { result?: number }[];
        const count = Number(data?.[0]?.result ?? 0);
        return count <= RATE_LIMIT_MAX;
      }
    } catch {
      // Fall through to bounded in-memory limiter if Upstash is transiently unreachable
    }
  }

  const now = Date.now();
  const existing = memoryRateLimit.get(ip);

  if (!existing || now > existing.resetAt) {
    if (memoryRateLimit.size >= MEMORY_MAX_KEYS) {
      const oldestKey = memoryRateLimit.keys().next().value;
      if (oldestKey) memoryRateLimit.delete(oldestKey);
    }
    memoryRateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_SEC * 1000 });
    return true;
  }

  if (existing.count >= RATE_LIMIT_MAX) {
    return false;
  }

  existing.count += 1;
  return true;
}

async function sendViaResend(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  if (!apiKey || !recipient) {
    return { ok: false, error: 'email_not_configured' };
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: sender,
      to: [recipient],
      reply_to: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
      html: [
        '<h2>New Portfolio Contact Submission</h2>',
        `<p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>`,
        `<p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>`,
        `<p><strong>Subject:</strong> ${escapeHtml(payload.subject)}</p>`,
        '<p><strong>Message:</strong></p>',
        `<p>${escapeHtml(payload.message).replaceAll('\n', '<br />')}</p>`,
      ].join('\n'),
    }),
  });

  if (!res.ok) {
    return { ok: false, error: 'email_provider_error' };
  }

  return { ok: true };
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return NextResponse.json({ error: 'Unsupported content type' }, { status: 415 });
    }

    const ip = getClientIp(request);
    const allowed = await checkRateLimit(ip);
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: z.flattenError(parsed.error).fieldErrors },
        { status: 400 }
      );
    }

    // Silently accept honeypot triggers without delivering email
    if (parsed.data.honeypot && parsed.data.honeypot.length > 0) {
      return NextResponse.json({ success: true, message: 'Message received' }, { status: 200 });
    }

    const { name, email, subject, message } = parsed.data;
    const emailConfigured = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL);

    if (emailConfigured) {
      const delivery = await sendViaResend({ name, email, subject, message });
      if (!delivery.ok) {
        return NextResponse.json(
          { error: 'Unable to deliver message right now. Please try again later.' },
          { status: 502 }
        );
      }
      return NextResponse.json(
        { success: true, message: 'Message sent successfully' },
        { status: 200 }
      );
    }

    // In production without email credentials, fail honestly instead of pretending to deliver.
    if (process.env.NODE_ENV === 'production' && process.env.ALLOW_SIMULATED_CONTACT !== 'true') {
      return NextResponse.json(
        { error: 'Email delivery is not configured yet. Please reach out directly by email.' },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { success: true, simulated: true, message: 'Message validated (dev mode)' },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
