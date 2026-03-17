import { useState, useEffect, useRef } from 'react';
import type { Bookmark } from '../types';

// ─── Text concatenation ───────────────────────────────────────────────────────

function itemText(b: Bookmark): string {
  return [b.title, b.description, ...(b.tags ?? []), b.category, b.subcategory ?? '']
    .join(' ')
    .trim();
}

// ─── BM25 (pure JS, zero dependencies) ───────────────────────────────────────

function tokenize(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
}

class BM25Index {
  private docs: { id: string; tokens: string[] }[];
  private idf: Map<string, number>;
  private avgdl: number;
  private readonly k1 = 1.5;
  private readonly b = 0.75;

  constructor(items: Bookmark[]) {
    this.docs = items.map((b) => ({ id: b.id, tokens: tokenize(itemText(b)) }));
    const N = this.docs.length;
    this.avgdl = this.docs.reduce((s, d) => s + d.tokens.length, 0) / (N || 1);
    const df = new Map<string, number>();
    this.docs.forEach(({ tokens }) =>
      new Set(tokens).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1))
    );
    this.idf = new Map();
    df.forEach((count, term) =>
      this.idf.set(term, Math.log((N - count + 0.5) / (count + 0.5) + 1))
    );
  }

  search(query: string, excludeIds: Set<string>, topK = 5): string[] {
    const qterms = tokenize(query);
    const scores = new Map<string, number>();
    this.docs.forEach(({ id, tokens }) => {
      if (excludeIds.has(id)) return;
      const dl = tokens.length;
      let score = 0;
      qterms.forEach((term) => {
        const tf = tokens.filter((t) => t === term).length;
        const idf = this.idf.get(term) ?? 0;
        score +=
          idf *
          ((tf * (this.k1 + 1)) /
            (tf + this.k1 * (1 - this.b + (this.b * dl) / this.avgdl)));
      });
      if (score > 0) scores.set(id, score);
    });
    return [...scores.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, topK)
      .map(([id]) => id);
  }
}

// ─── Transformer pipeline singleton ───────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type EmbedFn = (text: string, opts: { pooling: string; normalize: boolean }) => Promise<{ data: Float32Array }>;

let pipelinePromise: Promise<EmbedFn> | null = null;
let resolvedPipeline: EmbedFn | null = null;

function getOrLoadPipeline(): Promise<EmbedFn> {
  if (!pipelinePromise) {
    pipelinePromise = (async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mod = (await import('@xenova/transformers')) as any;
      const { pipeline, env } = mod;

      env.allowRemoteModels = true;
      env.useBrowserCache = true;

      // Set single-threaded WASM safely — avoids SharedArrayBuffer requirement
      try {
        env.backends.onnx.wasm.numThreads = 1;
      } catch {
        // env.backends might not be accessible in all versions; safe to skip
      }

      console.log('[semantic] Loading Xenova/all-MiniLM-L6-v2…');
      resolvedPipeline = (await pipeline(
        'feature-extraction',
        'Xenova/all-MiniLM-L6-v2'
      )) as EmbedFn;
      console.log('[semantic] Model ready.');
      return resolvedPipeline;
    })().catch((err) => {
      console.error('[semantic] Failed to load model:', err);
      pipelinePromise = null; // allow retry on next query
      throw err;
    });
  }
  return pipelinePromise;
}

// ─── Embedding cache ──────────────────────────────────────────────────────────

const embeddingCache = new Map<string, number[]>();

async function embed(text: string, cacheKey: string, pipe: EmbedFn): Promise<number[]> {
  const hit = embeddingCache.get(cacheKey);
  if (hit) return hit;
  const out = await pipe(text.slice(0, 512), { pooling: 'mean', normalize: true });
  const vec = Array.from(out.data);
  embeddingCache.set(cacheKey, vec);
  return vec;
}

function cosine(a: number[], b: number[]): number {
  let dot = 0;
  for (let i = 0; i < a.length; i++) dot += a[i] * b[i];
  return dot;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

const TOP_K = 5;
const DEBOUNCE_MS = 400;
const MIN_COSINE = 0.1; // lowered: small bookmark corpus means lower similarities

export function useSemanticSearch(
  items: Bookmark[],
  query: string,
  excludeIds: Set<string>
): { results: Bookmark[] } {
  const [results, setResults] = useState<Bookmark[]>([]);

  const bm25Ref = useRef<BM25Index | null>(null);
  const itemMapRef = useRef(new Map<string, Bookmark>());
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Stable ref so the semantic effect only re-runs on query change, not on
  // every excludeIds identity change (which happens on every render).
  const excludeIdsRef = useRef(excludeIds);
  useEffect(() => { excludeIdsRef.current = excludeIds; }, [excludeIds]);

  // Build BM25 + item map
  useEffect(() => {
    bm25Ref.current = new BM25Index(items);
    const map = new Map<string, Bookmark>();
    items.forEach((b) => map.set(b.id, b));
    itemMapRef.current = map;
  }, [items]);

  // Pre-load model + pre-embed all items silently on mount
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const pipe = await getOrLoadPipeline();
        for (const b of items) {
          if (cancelled) break;
          await embed(itemText(b), b.id, pipe);
        }
        console.log('[semantic] All items pre-embedded.');
      } catch (err) {
        console.error('[semantic] Pre-embedding failed:', err);
      }
    })();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  // Query-driven search
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!query.trim()) {
      setResults([]);
      return;
    }

    // Step 1 — instant BM25
    if (bm25Ref.current) {
      const ids = bm25Ref.current.search(query, excludeIdsRef.current, TOP_K);
      setResults(ids.flatMap((id) => { const b = itemMapRef.current.get(id); return b ? [b] : []; }));
    }

    // Step 2 — debounced semantic upgrade
    let cancelled = false;
    debounceRef.current = setTimeout(() => {
      void (async () => {
        try {
          const pipe = resolvedPipeline ?? (await getOrLoadPipeline());
          if (cancelled) return;

          const queryVec = await embed(query, `__q__${query}`, pipe);
          if (cancelled) return;

          const scored: { item: Bookmark; score: number }[] = [];
          for (const b of items) {
            if (excludeIdsRef.current.has(b.id)) continue;
            const vec = await embed(itemText(b), b.id, pipe);
            scored.push({ item: b, score: cosine(queryVec, vec) });
          }

          console.log('[semantic] Top scores:', scored.sort((a,b) => b.score - a.score).slice(0,5).map(x => `${x.item.title}: ${x.score.toFixed(3)}`));

          if (cancelled) return;
          setResults(
            scored
              .sort((a, b) => b.score - a.score)
              .slice(0, TOP_K)
              .filter((x) => x.score >= MIN_COSINE)
              .map((x) => x.item)
          );
        } catch (err) {
          console.error('[semantic] Search failed:', err);
        }
      })();
    }, DEBOUNCE_MS);

    return () => {
      cancelled = true;
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, items]);

  return { results };
}
