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
    // TODO(human): 이 함수를 완성하세요.
    // 힌트: 아래 변수들을 활용하세요.
    // - newEntry = { name, score, date: new Date().toLocaleDateString("ko-KR") }
    // - MAX_ENTRIES = 10
    // - STORAGE_KEY 로 localStorage 에 저장
    // - setRanking 으로 상태 업데이트
  }, []);

  const clearRanking = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setRanking([]);
  }, []);

  return { ranking, addScore, clearRanking };
}
