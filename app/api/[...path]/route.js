import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const routes = [
  /^health$/, /^config$/, /^auth\/(register|login|logout|me)$/,
  /^products(\/mine|\/[a-f0-9]{24})?$/i, /^admin\/(users|products)$/
];
async function forward(request, context) {
  const { path } = await context.params;
  const slug = path.join('/');
  if (!routes.some(rule => rule.test(slug))) return NextResponse.json({ error: 'Endpoint not found.' }, { status: 404 });
  const configured = process.env.BACKEND_URL || 'http://localhost:5000';
  try {
    const base = new URL(configured);
    if (!['http:', 'https:'].includes(base.protocol)) throw new Error('Invalid backend protocol');
    const url = new URL('/api/' + slug, base);
    url.search = new URL(request.url).search;
    const headers = new Headers();
    for (const name of ['cookie', 'origin', 'accept', 'content-type']) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }
    const init = { method: request.method, headers, redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(15000) };
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      const body = await request.text();
      if (new TextEncoder().encode(body).length > 32768) return NextResponse.json({ error: 'Request is too large.' }, { status: 413 });
      init.body = body;
    }
    const response = await fetch(url, init);
    const output = new Headers({ 'Content-Type': response.headers.get('content-type') || 'application/json', 'Cache-Control': 'no-store' });
    for (const cookie of response.headers.getSetCookie()) output.append('Set-Cookie', cookie);
    return new Response(response.body, { status: response.status, headers: output });
  } catch {
    return NextResponse.json({ error: 'Unable to reach the backend. Check the API server and try again.' }, { status: 502 });
  }
}
export const GET = forward;
export const POST = forward;
export const PUT = forward;
