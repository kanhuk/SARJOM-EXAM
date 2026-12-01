const memoryStore = new Map<string, { ts: number; data: unknown }>();

export async function fetchWithInstantCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs = 60_000,
  onFresh?: (fresh: T) => void
): Promise<T> {
  const now = Date.now();
  const mem = memoryStore.get(key);

  // 1. Check in-memory cache first (0ms)
  if (mem) {
    if (now - mem.ts > ttlMs) {
      void fetcher()
        .then((fresh) => {
          memoryStore.set(key, { ts: Date.now(), data: fresh });
          try {
            sessionStorage.setItem(`sarjom_cache_${key}`, JSON.stringify({ ts: Date.now(), data: fresh }));
          } catch {}
          onFresh?.(fresh);
        })
        .catch(() => {});
    }
    return mem.data as T;
  }

  // 2. Check sessionStorage across route navigations
  if (typeof window !== "undefined") {
    try {
      const raw = sessionStorage.getItem(`sarjom_cache_${key}`);
      if (raw) {
        const parsed = JSON.parse(raw) as { ts: number; data: T };
        memoryStore.set(key, parsed);
        if (now - parsed.ts > ttlMs) {
          void fetcher()
            .then((fresh) => {
              memoryStore.set(key, { ts: Date.now(), data: fresh });
              try {
                sessionStorage.setItem(`sarjom_cache_${key}`, JSON.stringify({ ts: Date.now(), data: fresh }));
              } catch {}
              onFresh?.(fresh);
            })
            .catch(() => {});
        }
        return parsed.data;
      }
    } catch {}
  }

  // 3. Network fetch on cold start
  const fresh = await fetcher();
  memoryStore.set(key, { ts: now, data: fresh });
  if (typeof window !== "undefined") {
    try {
      sessionStorage.setItem(`sarjom_cache_${key}`, JSON.stringify({ ts: now, data: fresh }));
    } catch {}
  }
  return fresh;
}

export function invalidateSarjomCache(prefix?: string) {
  for (const k of Array.from(memoryStore.keys())) {
    if (!prefix || k.startsWith(prefix)) memoryStore.delete(k);
  }
  if (typeof window !== "undefined") {
    try {
      for (let i = sessionStorage.length - 1; i >= 0; i--) {
        const k = sessionStorage.key(i);
        if (k && k.startsWith("sarjom_cache_") && (!prefix || k.startsWith(`sarjom_cache_${prefix}`))) {
          sessionStorage.removeItem(k);
        }
      }
    } catch {}
  }
}