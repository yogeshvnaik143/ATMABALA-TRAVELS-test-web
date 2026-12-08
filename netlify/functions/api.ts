import { dispatchApiRequest } from '../../server/aiHandlers';

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

export default async function handler(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  let payload: Record<string, unknown> = {};
  if (req.method === 'POST') {
    try {
      const raw = await req.text();
      if (raw.trim()) {
        payload = JSON.parse(raw) as Record<string, unknown>;
      }
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON request body.' }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }
  }

  const url = new URL(req.url);
  const result = await dispatchApiRequest(req.method, url.pathname, payload);

  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: JSON_HEADERS,
  });
}
