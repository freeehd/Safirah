import { NextRequest, NextResponse } from 'next/server';

/**
 * Programme interest — the page's only conversion action.
 *
 * Two things happen, and neither charges anyone:
 *   1. The person is added to Hirah's Kit form.
 *   2. When KIT_API_KEY is configured they are also tagged for this programme
 *      and enrolled in its sequence, so an existing contact still gets this
 *      programme's mail instead of being silently skipped.
 *
 * The confirmation email is sent **by Kit**, not by this site. The SMTP path
 * and its template (`lib/program-email.ts`) are kept in the repo and remain
 * importable for one-off sends, but submitting this form no longer triggers
 * them — one email per request, owned in one place.
 */

export const runtime = 'nodejs';

const KIT_FORM_ID = process.env.KIT_PROGRAM_FORM_ID || '9471578';
const KIT_FORM_ENDPOINT = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`;

const KIT_API_BASE = (process.env.KIT_API_BASE || 'https://api.kit.com').replace(/\/$/, '');
const KIT_API_KEY = process.env.KIT_API_KEY;
const KIT_TAG_NAME = (process.env.KIT_PROGRAM_TAG || 'programme:8-week-inner-reset').trim();
const KIT_SEQUENCE_ID = (process.env.KIT_PROGRAM_SEQUENCE_ID || '').trim();

interface Payload {
  firstName?: string;
  email?: string;
  pull?: string;
  tried?: string;
  costing?: string;
  source?: string;
}

const clean = (value: unknown, max = 2000) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

/* ── Kit v4 helpers (only used when a key is present) ─────────────── */

function kit(path: string) {
  return `${KIT_API_BASE}/v4${path.startsWith('/') ? '' : '/'}${path}`;
}

async function kitFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(kit(path), {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'X-Kit-Api-Key': KIT_API_KEY as string,
      ...(init?.headers || {}),
    },
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`${path} -> ${res.status} ${await res.text().catch(() => '')}`);
  }
  return (await res.json().catch(() => ({}))) as T;
}

let tagsCache: Array<{ id: number; name: string }> | null = null;
let customFieldsCache: Array<{ id: number; key: string }> | null = null;

/**
 * Kit silently ignores fields that do not exist yet, which would drop her
 * answers on the floor. Create any missing ones first.
 */
async function ensureCustomFields(keys: string[]) {
  if (!keys.length) return;
  if (!customFieldsCache) {
    const data = await kitFetch<{ custom_fields: Array<{ id: number; key: string }> }>(
      '/custom_fields'
    );
    customFieldsCache = data.custom_fields || [];
  }
  const have = new Set(customFieldsCache.map((f) => f.key.toLowerCase()));
  const label = (key: string) =>
    key.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\b\w/g, (m) => m.toUpperCase());

  for (const key of keys) {
    if (!key || have.has(key.toLowerCase())) continue;
    const created = await kitFetch<{ custom_field: { id: number; key: string } }>('/custom_fields', {
      method: 'POST',
      body: JSON.stringify({ label: label(key) }),
    });
    customFieldsCache.push(created.custom_field);
    have.add(created.custom_field.key.toLowerCase());
  }
}

async function ensureTagId(name: string): Promise<number> {
  if (!tagsCache) {
    const data = await kitFetch<{ tags: Array<{ id: number; name: string }> }>('/tags');
    tagsCache = data.tags || [];
  }
  const found = tagsCache.find((t) => t.name.toLowerCase() === name.toLowerCase());
  if (found) return found.id;
  const created = await kitFetch<{ tag: { id: number; name: string } }>('/tags', {
    method: 'POST',
    body: JSON.stringify({ name }),
  });
  tagsCache.push(created.tag);
  return created.tag.id;
}

/**
 * Tags and enrols the person for this programme. Returns what actually
 * happened so the caller can decide whether an SMTP email is still needed.
 */
async function addToProgramme(input: {
  email: string;
  firstName: string;
  pull: string;
  tried: string;
  costing: string;
  source: string;
}): Promise<{ tagged: boolean; enrolled: boolean }> {
  const fields = {
    programme: '8-week-inner-reset',
    pull: input.pull || null,
    already_tried: input.tried || null,
    costing: input.costing || null,
    source: input.source,
  };

  await ensureCustomFields(Object.keys(fields).filter((k) => fields[k as keyof typeof fields] !== null));

  const subscriber = await kitFetch<{ subscriber: { id: number } }>('/subscribers', {
    method: 'POST',
    body: JSON.stringify({
      email_address: input.email,
      first_name: input.firstName,
      fields,
    }),
  });

  const subscriberId = subscriber?.subscriber?.id;
  if (!subscriberId) return { tagged: false, enrolled: false };

  const tagId = await ensureTagId(KIT_TAG_NAME);
  await kitFetch(`/tags/${tagId}/subscribers/${subscriberId}`, { method: 'POST', body: '{}' });

  let enrolled = false;
  if (KIT_SEQUENCE_ID) {
    await kitFetch(`/sequences/${KIT_SEQUENCE_ID}/subscribers/${subscriberId}`, {
      method: 'POST',
      body: '{}',
    });
    enrolled = true;
  }

  return { tagged: true, enrolled };
}

/* ── Route ────────────────────────────────────────────────────────── */

/**
 * Config health check. Booleans only — never returns a key or a secret — so a
 * deploy can be confirmed without sending a real request through the form.
 */
export async function GET() {
  return NextResponse.json({
    form: KIT_FORM_ID,
    kitApiKey: Boolean(KIT_API_KEY),
    tag: KIT_TAG_NAME,
    sequence: KIT_SEQUENCE_ID || null,
    confirmationEmail: 'kit',
  });
}

export async function POST(request: NextRequest) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const email = clean(body.email, 320).toLowerCase();
  const firstName = clean(body.firstName, 80);
  const pull = clean(body.pull, 200);
  const tried = clean(body.tried, 1000);
  const costing = clean(body.costing, 2000);
  const source = clean(body.source, 80) || '8-week-inner-reset';

  if (!isEmail(email)) {
    return NextResponse.json({ error: 'A valid email address is required.' }, { status: 400 });
  }
  if (!firstName) {
    return NextResponse.json({ error: 'A first name is required.' }, { status: 400 });
  }

  /* 1. The form. A failure here must not lose the lead, so it is logged,
        not thrown — the programme adds below are the promise the page made. */
  let subscribed = false;
  try {
    const form = new FormData();
    form.append('email_address', email);
    form.append('fields[first_name]', firstName);
    form.append('fields[programme]', '8-week-inner-reset');
    if (pull) form.append('fields[pull]', pull);
    if (tried) form.append('fields[already_tried]', tried);
    if (costing) form.append('fields[costing]', costing);
    if (source) form.append('fields[source]', source);

    const res = await fetch(KIT_FORM_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: form,
      cache: 'no-store',
    });
    subscribed = res.ok;
    if (!res.ok) {
      console.error('Kit form subscribe failed', res.status, await res.text().catch(() => ''));
    }
  } catch (error) {
    console.error('Kit form subscribe error', error);
  }

  /* 2. Tag + sequence. Runs for an existing subscriber too, which is the
        whole point: someone already on the list still needs this programme's
        mail, not a duplicate contact. */
  let tagged = false;
  let enrolled = false;
  if (KIT_API_KEY) {
    try {
      const result = await addToProgramme({ email, firstName, pull, tried, costing, source });
      tagged = result.tagged;
      enrolled = result.enrolled;
    } catch (error) {
      console.error('Kit programme tagging/enrolment failed', error);
    }
  }

  /* 3. The confirmation email is Kit's job — it runs from the form/automation
        inside Kit. `emailed` therefore means "Kit accepted the submission and
        will send", not "this server opened an SMTP connection". */
  const emailed = subscribed;

  if (!subscribed && !tagged) {
    return NextResponse.json(
      { error: 'Could not record the request. Please email hello@hirahsaficoach.com.' },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, emailed, subscribed, tagged, enrolled });
}
