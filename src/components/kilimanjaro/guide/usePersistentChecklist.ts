"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

type CachedValue = { value: string; message: string };

const cache = new Map<string, CachedValue>();
const SERVER_SNAPSHOT = "\u0000[]";

function eventName(storageKey: string) {
  return `sheroars-checklist:${storageKey}`;
}

function readSnapshot(storageKey: string, restoreMessage: string) {
  const cached = cache.get(storageKey);
  if (cached?.message) return `${cached.message}\u0000${cached.value}`;

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved !== null) return `\u0000${saved}`;
    if (cached) return `\u0000${cached.value}`;
    return SERVER_SNAPSHOT;
  } catch {
    return `${cached?.message ?? restoreMessage}\u0000${cached?.value ?? "[]"}`;
  }
}

function subscribe(storageKey: string, onChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== storageKey && event.key !== null) return;
    cache.delete(storageKey);
    onChange();
  };
  const localEvent = eventName(storageKey);

  window.addEventListener("storage", handleStorage);
  window.addEventListener(localEvent, onChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(localEvent, onChange);
  };
}

export default function usePersistentChecklist(
  storageKey: string,
  allowedItems: ReadonlySet<string>,
  restoreMessage: string,
  saveMessage: string,
) {
  const subscribeToKey = useCallback(
    (onChange: () => void) => subscribe(storageKey, onChange),
    [storageKey],
  );
  const getSnapshot = useCallback(
    () => readSnapshot(storageKey, restoreMessage),
    [restoreMessage, storageKey],
  );
  const snapshot = useSyncExternalStore(subscribeToKey, getSnapshot, () => SERVER_SNAPSHOT);
  const separator = snapshot.indexOf("\u0000");
  const storageMessage = snapshot.slice(0, separator);
  const rawValue = snapshot.slice(separator + 1);
  const checked = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(rawValue);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((value): value is string => typeof value === "string" && allowedItems.has(value));
    } catch {
      return [];
    }
  }, [allowedItems, rawValue]);
  const validSnapshot = useMemo(() => {
    try {
      return Array.isArray(JSON.parse(rawValue));
    } catch {
      return false;
    }
  }, [rawValue]);

  const updateChecked = useCallback((next: string[]) => {
    const value = JSON.stringify([...new Set(next.filter((item) => allowedItems.has(item)))]);
    try {
      window.localStorage.setItem(storageKey, value);
      cache.delete(storageKey);
    } catch {
      cache.set(storageKey, { value, message: saveMessage });
    }
    window.dispatchEvent(new Event(eventName(storageKey)));
  }, [allowedItems, saveMessage, storageKey]);

  return {
    checked,
    storageMessage: storageMessage || (validSnapshot ? "" : restoreMessage),
    updateChecked,
  };
}
