'use client';

import { useSyncExternalStore } from 'react';
import { blank, parsePassport, type Passport } from '@/lib/passport';

const key = 'galaxia-encantada:passport:v1';
const listeners = new Set<() => void>();
let cached: Passport | undefined;
let temporary = false;

function read() {
  if (!cached) {
    try { cached = parsePassport(localStorage.getItem(key)); }
    catch { temporary = true; cached = blank; }
  }
  return cached;
}

function sync(event: StorageEvent) {
  if (event.key !== key && event.key !== null) return;
  cached = undefined;
  listeners.forEach(notify => notify());
}

function subscribe(notify: () => void) {
  if (!listeners.size) window.addEventListener('storage', sync);
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      window.removeEventListener('storage', sync);
      if (!temporary) cached = undefined;
    }
  };
}

export function update(change: (p: Passport) => Passport) {
  const old = read();
  const next = change(old);
  if (old === next) return;
  cached = next;
  try {
    if (next === blank) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(next));
    temporary = false;
  } catch { temporary = true; }
  listeners.forEach(notify => notify());
}

const server = () => undefined;
export function usePassport() {
  return useSyncExternalStore(subscribe, read, server);
}
export function useTemporaryStorage() {
  return useSyncExternalStore(subscribe, () => temporary, () => false);
}
