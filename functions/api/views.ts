interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  VIEWS_KV?: KVNamespace;
}

interface EventContext {
  request: Request;
  env: Env;
}

const VIEWS_KEY = "total_views";
const BOT_PATTERN =
  /bot|crawl|spider|slurp|facebookexternalhit|linkedinbot|headless|lighthouse|preview/i;

function jsonResponse(views: number | null): Response {
  return new Response(JSON.stringify({ views }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

async function readViews(kv: KVNamespace): Promise<number> {
  const raw = await kv.get(VIEWS_KEY);
  const parsed = raw ? Number.parseInt(raw, 10) : 0;
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export async function onRequestGet(context: EventContext): Promise<Response> {
  const kv = context.env.VIEWS_KV;
  if (!kv) return jsonResponse(null);

  const views = await readViews(kv);
  return jsonResponse(views);
}

export async function onRequestPost(context: EventContext): Promise<Response> {
  const kv = context.env.VIEWS_KV;
  if (!kv) return jsonResponse(null);

  const current = await readViews(kv);
  const ua = context.request.headers.get("user-agent") ?? "";
  if (BOT_PATTERN.test(ua)) {
    return jsonResponse(current);
  }

  const next = current + 1;
  await kv.put(VIEWS_KEY, String(next));
  return jsonResponse(next);
}
