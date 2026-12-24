export interface WishRecord {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

const WISHES_KEY = 'wedding:wishes';

function getRedisConfig(): { url: string; token: string } | null {
  const env = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process?.env;
  if (!env) return null;

  const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ''), token };
}

async function runRedisCommand<T>(
  config: { url: string; token: string },
  command: Array<string | number>
): Promise<T> {
  const res = await fetch(config.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });

  if (!res.ok) {
    throw new Error(`Redis error: ${res.status}`);
  }

  const data = (await res.json()) as { result: T; error?: string };
  if (data.error) {
    throw new Error(data.error);
  }
  return data.result;
}

export async function GET(): Promise<Response> {
  const config = getRedisConfig();
  if (!config) {
    return Response.json(
      { configured: false, wishes: [] },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const rawItems = await runRedisCommand<string[]>(config, [
      'LRANGE',
      WISHES_KEY,
      0,
      -1,
    ]);

    const wishes: WishRecord[] = [];
    for (const item of rawItems ?? []) {
      try {
        const parsed = JSON.parse(item) as Partial<WishRecord>;
        if (parsed && typeof parsed.message === 'string') {
          wishes.push({
            id: parsed.id || String(wishes.length),
            name: parsed.name?.trim() || 'Well Wisher',
            message: parsed.message,
            createdAt: parsed.createdAt || new Date().toISOString(),
          });
        }
      } catch {
        // Ignore malformed entries
      }
    }

    return Response.json(
      { configured: true, wishes },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return Response.json(
      { configured: true, wishes: [], error: 'Failed to load wishes.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}

export async function POST(request: Request): Promise<Response> {
  const config = getRedisConfig();
  if (!config) {
    return Response.json(
      { error: 'Wishes storage is not connected yet. Please connect Upstash Redis in Vercel Storage.' },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as { name?: unknown; message?: unknown };
    const rawName = typeof body.name === 'string' ? body.name.trim() : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

    if (!rawMessage) {
      return Response.json(
        { error: 'Please write a wish message before sending.' },
        { status: 400 }
      );
    }

    const wish: WishRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: (rawName || 'Well Wisher').slice(0, 80),
      message: rawMessage.slice(0, 500),
      createdAt: new Date().toISOString(),
    };

    await runRedisCommand<number>(config, [
      'LPUSH',
      WISHES_KEY,
      JSON.stringify(wish),
    ]);

    return Response.json({ ok: true, wish }, { status: 201 });
  } catch {
    return Response.json(
      { error: 'Could not save your wish right now. Please try again.' },
      { status: 500 }
    );
  }
}
