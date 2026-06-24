import { useState, useCallback, useEffect } from "react";
import { makeInitialGrid, moveGrid, addRandomTile, canMove } from "./game2048Logic.js";
import { useBoardDrag } from "./useBoardDrag.js";
import { useRanking } from "./useRanking.js";

const ARROW_DIRS = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
};

export function useGame2048() {
  const [grid, setGrid] = useState(makeInitialGrid);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [pendingRank, setPendingRank] = useState(null);
  const { ranking, addScore, clearRanking } = useRanking();

  const handleMove = useCallback(
    (direction) => {
      if (gameOver) return;
      setGrid((prevGrid) => {
        const result = moveGrid(prevGrid, direction);
        if (!result.changed) return prevGrid;

        setScore((s) => s + result.gained);

        if (result.won) {
          setStatus("2048을 만들었습니다!");
          return addRandomTile(result.grid);
        }

        const finalGrid = addRandomTile(result.grid);
        if (!canMove(finalGrid)) {
          setGameOver(true);
          setStatus("게임 오버 — 더 이상 움직일 수 없어요");
        } else {
          setStatus("");
        }
        return finalGrid;
      });
    },
    [gameOver]
  );

  useEffect(() => {
    if (gameOver) setPendingRank(score);
  }, [gameOver]);

  useEffect(() => {
    function onKeyDown(e) {
      const dir = ARROW_DIRS[e.key];
      if (dir) { e.preventDefault(); handleMove(dir); }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleMove]);

  const submitRank = useCallback((name) => {
    if (pendingRank !== null) addScore(name, pendingRank);
    setPendingRank(null);
  }, [pendingRank, addScore]);

  const dismissRank = useCallback(() => setPendingRank(null), []);

  const resetGame = useCallback(() => {
    setGrid(makeInitialGrid());
    setScore(0);
    setStatus("");
    setGameOver(false);
    setPendingRank(null);
  }, []);

  const { handlePointerDown, handlePointerUp } = useBoardDrag(handleMove);

  return { grid, score, status, gameOver, resetGame, handlePointerDown, handlePointerUp, ranking, pendingRank, submitRank, dismissRank, clearRanking };
}
