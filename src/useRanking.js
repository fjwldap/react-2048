import { useState, useCallback } from "react";

const STORAGE_KEY = "ranking_2048";
const MAX_ENTRIES = 10;

function loadRanking() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function useRanking() {
  const [ranking, setRanking] = useState(loadRanking);

  const addScore = useCallback((name, score) => {
    const newEntry = { name, score, date: new Date().toLocaleDateString("ko-KR") };
    setRanking((prev) => {
      const updated = [...prev, newEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_ENTRIES);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearRanking = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setRanking([]);
  }, []);

  return { ranking, addScore, clearRanking };
}
