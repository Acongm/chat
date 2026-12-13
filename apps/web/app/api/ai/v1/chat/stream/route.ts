import { NextRequest } from 'next/server';
import {
  applyUpstreamCallerHeaders,
  echoRequestId,
} from '../../../../../../lib/upstream-caller';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const UPSTREAM =
  process.env.AI_CHAT_UPSTREAM_URL?.trim() ||
  (process.env.VERCEL_ENV === 'production' ? 'https://api.acongm.com/api/ai/v1/chat/stream' : '');

const FORWARD_HEADERS = [
  'content-type',
  'accept',
  'x-client-id',
  'x-call-source',
  'x-conversation-id',
  'x-request-id',
  'x-api-secret',
  'authorization',
] as const;

export async function POST(request: NextRequest) {
  if (!UPSTREAM) return new Response(null, { status: 503 });
  const body = await request.text();
  const headers = new Headers();
  for (const name of FORWARD_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  if (!headers.has('content-type')) {
    headers.set('content-type', 'application/json');
  }
  if (!headers.has('accept')) {
    headers.set('accept', 'text/event-stream');
  }
  const requestId = applyUpstreamCallerHeaders(headers, 'chat-site:doc-chat');

  let upstream: Response;
  try {
    upstream = await fetch(UPSTREAM, {
      method: 'POST',
      headers,
      body,
      cache: 'no-store',
      signal: request.signal,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'upstream unreachable';
    const errorHeaders = new Headers();
    echoRequestId(errorHeaders, requestId);
    return Response.json(
      { type: 'error', message: `AI 上游不可达：${message}`, requestId },
      { status: 502, headers: errorHeaders },
    );
  }

  const responseHeaders = new Headers();
  const contentType = upstream.headers.get('content-type');
  if (contentType) responseHeaders.set('content-type', contentType);
  responseHeaders.set('cache-control', 'no-cache, no-transform');
  responseHeaders.set('x-accel-buffering', 'no');
  echoRequestId(
    responseHeaders,
    upstream.headers.get('x-request-id')?.trim() || requestId,
  );

  return new Response(upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  });
}
