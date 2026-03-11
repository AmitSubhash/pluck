"use client";

import { useState, useCallback, useEffect } from "react";
import type { DownloadHistoryEntry } from "../lib/types";
import { HISTORY_STORAGE_KEY, MAX_HISTORY_ENTRIES } from "../lib/constants";

function loadHistory(): DownloadHistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as DownloadHistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function saveHistory(entries: DownloadHistoryEntry[]): void {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // localStorage might be full or unavailable
  }
}

export function useDownloadHistory() {
  const [history, setHistory] = useState<DownloadHistoryEntry[]>([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const addEntry = useCallback((entry: DownloadHistoryEntry) => {
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, MAX_HISTORY_ENTRIES);
      saveHistory(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    saveHistory([]);
    setHistory([]);
  }, []);

  return { history, addEntry, clearHistory };
}
