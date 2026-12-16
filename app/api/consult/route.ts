import { NextResponse } from 'next/server';

/**
 * The landing page's booking form posts multipart FormData (the form script sends the fields as a
 * FormData body). The site's real handler at /api/consultations reads JSON, so this maps one to the
 * other instead of asking the form to carry a script of its own.
 *
 * The Kit key, the Resend key and the reply address stay where they were: in the env of
 * /api/consultations.
 */
export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid body' }, { status: 400 });
  }

  const field = (name: string) => String(form.get(name) ?? '').trim();

  const body = {
    name: field('name'),
    email: field('email'),
    preferred: field('preferred'),
    message: field('message'),
    topic: field('topic'),
    consent: true,
    source: 'landing',
  };

  if (body.name.length < 2 || !/.+@.+\..+/.test(body.email) || body.message.length < 6) {
    return NextResponse.json({ ok: false, error: 'Missing fields' }, { status: 422 });
  }

  const res = await fetch(new URL('/api/consultations', req.url), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
