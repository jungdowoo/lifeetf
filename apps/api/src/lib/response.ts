export const json = (data: unknown, init: ResponseInit = {}): Response =>
  new Response(JSON.stringify(data), {
    ...init,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      ...init.headers
    }
  });

export const notFound = (message: string): Response => json({ error: message }, { status: 404 });

export const badRequest = (message: string, details?: unknown): Response =>
  json({ error: message, details }, { status: 400 });
