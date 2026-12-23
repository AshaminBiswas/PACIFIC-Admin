import { useState, useEffect, useCallback } from "react";
import { supabase } from "./supabase";
import type {
  Product,
  Solution,
  HeroImage,
  PageBanner,
  Catalog,
} from "./database.types";

const memCache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL_MS = 5 * 60 * 1000;

function getCached<T>(key: string): T[] | null {
  const mem = memCache.get(key);
  if (mem && Date.now() - mem.timestamp < CACHE_TTL_MS) {
    return mem.data as T[];
  }
  try {
    const raw = sessionStorage.getItem(`pacific_cache_${key}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Date.now() - parsed.ts < CACHE_TTL_MS) {
        memCache.set(key, { data: parsed.data, timestamp: parsed.ts });
        return parsed.data as T[];
      }
      sessionStorage.removeItem(`pacific_cache_${key}`);
    }
  } catch {
    // sessionStorage unavailable
  }
  return null;
}

function setCache<T>(key: string, data: T[]): void {
  const now = Date.now();
  memCache.set(key, { data, timestamp: now });
  try {
    sessionStorage.setItem(`pacific_cache_${key}`, JSON.stringify({ data, ts: now }));
  } catch {
    // sessionStorage full or unavailable
  }
}

interface UseDataResult<T> {
  data: T[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/** Shared Supabase admin table hook with 5-minute memory + session cache. */
function useAdminTable<T>(
  table: string,
  cacheKey: string,
  orderBy = "sort_order"
): UseDataResult<T> {
  const [data, setData] = useState<T[]>(() => getCached<T>(cacheKey) ?? []);
  const [loading, setLoading] = useState(() => !getCached<T>(cacheKey));
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(
    async (bust = false) => {
      if (!bust) {
        const cached = getCached<T>(cacheKey);
        if (cached) {
          setData(cached);
          setLoading(false);
          return;
        }
      }
      setLoading(true);
      try {
        const { data: rows, error: err } = await supabase
          .from(table as any)
          .select("*")
          .order(orderBy, { ascending: true });
        if (err) throw err;
        const result = (rows as T[]) || [];
        setCache(cacheKey, result);
        setData(result);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    },
    [table, cacheKey, orderBy]
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: () => fetchData(true) };
}

export function useAdminProducts(): UseDataResult<Product> {
  return useAdminTable<Product>("products", "admin_products");
}

export function useAdminSolutions(): UseDataResult<Solution> {
  return useAdminTable<Solution>("solutions", "admin_solutions");
}

export function useAdminHeroImages(): UseDataResult<HeroImage> {
  return useAdminTable<HeroImage>("hero_images", "admin_hero_images");
}

export function useAdminPageBanners(): UseDataResult<PageBanner> {
  return useAdminTable<PageBanner>("page_banners", "admin_page_banners", "page_slug");
}

export function useAdminCatalogs(): UseDataResult<Catalog> {
  return useAdminTable<Catalog>("catalogs", "admin_catalogs");
}
