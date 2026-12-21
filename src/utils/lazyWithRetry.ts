import React, { lazy } from 'react';

const RELOAD_STORAGE_KEY = 'pacific_admin_chunk_reload_active';

export function isChunkLoadError(error: unknown): boolean {
  const errorMessage =
    (error as any)?.message || (typeof error === 'string' ? error : String(error || ''));
  return (
    errorMessage.includes('dynamically imported module') ||
    errorMessage.includes('Failed to load module script') ||
    errorMessage.includes('Strict MIME type checking') ||
    errorMessage.includes('Loading chunk') ||
    errorMessage.includes('Importing a module script failed') ||
    errorMessage.includes('error loading dynamically imported module')
  );
}

/**
 * Triggers a single guarded page reload if a stale deployment chunk error occurs.
 * Returns true if a reload was initiated.
 */
export function reloadOnStaleChunk(error: unknown): boolean {
  if (!isChunkLoadError(error)) return false;

  let alreadyReloaded = false;
  try {
    alreadyReloaded = sessionStorage.getItem(RELOAD_STORAGE_KEY) === 'true';
  } catch {}

  if (!alreadyReloaded) {
    console.warn('[Pacific LazyLoad] Stale deployment chunk detected. Auto-refreshing console to latest version...', error);
    try {
      sessionStorage.setItem(RELOAD_STORAGE_KEY, 'true');
    } catch {}
    window.location.reload();
    return true;
  }

  try {
    sessionStorage.removeItem(RELOAD_STORAGE_KEY);
  } catch {}
  return false;
}

/**
 * Generic dynamic import wrapper with automatic stale-chunk reload recovery.
 */
export async function importWithRetry<T>(importer: () => Promise<T>): Promise<T> {
  try {
    const mod = await importer();
    try {
      sessionStorage.removeItem(RELOAD_STORAGE_KEY);
    } catch {}
    return mod;
  } catch (error) {
    if (reloadOnStaleChunk(error)) {
      return new Promise<T>(() => {});
    }
    throw error;
  }
}

/**
 * Enhanced React.lazy wrapper that handles stale Vite deployment chunks.
 */
export function lazyWithRetry<T extends React.ComponentType<any>>(
  importer: () => Promise<{ default: T }>
): React.LazyExoticComponent<T> {
  return lazy(() => importWithRetry(importer));
}
