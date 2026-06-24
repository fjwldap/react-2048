import { useState } from "react";
import { SIZE } from "./game2048Logic.js";
import { useGame2048 } from "./useGame2048.js";
import RankingBoard from "./RankingBoard.jsx";

const TILE_COLORS = {
  2: "#eee4da", 4: "#ede0c8", 8: "#f2b179", 16: "#f59563",
  32: "#f67c5f", 64: "#f65e3b", 128: "#edcf72", 256: "#edcc61",
  512: "#edc850", 1024: "#edc53f", 2048: "#edc22e",
};

const GAP = 8;
const CELL_PCT = 100 / SIZE;

function cellStyle(r, c) {
  return {
    position: "absolute",
    left: `calc(${c * CELL_PCT}% + ${GAP / 2}px)`,
    top: `calc(${r * CELL_PCT}% + ${GAP / 2}px)`,
    width: `calc(${CELL_PCT}% - ${GAP}px)`,
    height: `calc(${CELL_PCT}% - ${GAP}px)`,
    borderRadius: 6,
  };
}

function BoardBackground() {
  return Array.from({ length: SIZE * SIZE }).map((_, idx) => {
    const r = Math.floor(idx / SIZE);
    const c = idx % SIZE;
    return (
      <div
        key={`bg-${r}-${c}`}
        style={{ ...cellStyle(r, c), background: "rgba(238,228,218,0.35)" }}
      />
    );
  });
}

function Tile({ tile, r, c }) {
  const animation = tile.isNew
    ? "tile-appear 0.15s ease"
    : tile.isMerged
    ? "tile-merge 0.12s ease"
    : "none";

  return (
    <div
      style={{
        ...cellStyle(r, c),
        background: TILE_COLORS[tile.value] || "#3c3a32",
        color: tile.value <= 4 ? "#776e65" : "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: tile.value >= 1024 ? 20 : tile.value >= 128 ? 22 : 26,
        transition: "left 0.1s ease, top 0.1s ease",
        pointerEvents: "none",
        animation,
      }}
    >
      {tile.value}
    </div>
  );
}

export default function Game2048() {
  const { grid, score, status, gameOver, resetGame, handlePointerDown, handlePointerUp, ranking, pendingRank, submitRank, dismissRank, clearRanking } = useGame2048();
  const [nameInput, setNameInput] = useState("");
  const [showRanking, setShowRanking] = useState(false);

  function handleSubmitRank(e) {
    e.preventDefault();
    const name = nameInput.trim() || "익명";
    submitRank(name);
    setNameInput("");
    setShowRanking(true);
  }

  return (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 14, color: "#6b6b66" }}>
          점수 <b style={{ color: "#1a1a18", fontSize: 18, marginLeft: 4 }}>{score}</b>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => setShowRanking((v) => !v)}
            style={{ fontSize: 13, padding: "8px 14px", borderRadius: 8, border: "1px solid #bbada0", background: showRanking ? "#bbada0" : "transparent", color: showRanking ? "white" : "#8f7a66", cursor: "pointer" }}
          >
            랭킹
          </button>
          <button
            onClick={resetGame}
            style={{ fontSize: 13, padding: "8px 14px", borderRadius: 8, border: "1px solid #bbada0", background: "#8f7a66", color: "white", cursor: "pointer" }}
          >
            새 게임
          </button>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "1",
          background: "#bbada0",
          borderRadius: 12,
          padding: GAP,
          boxSizing: "border-box",
          touchAction: "none",
          cursor: "grab",
          userSelect: "none",
        }}
        onMouseDown={(e) => handlePointerDown(e.clientX, e.clientY)}
        onMouseUp={(e) => handlePointerUp(e.clientX, e.clientY)}
        onTouchStart={(e) => handlePointerDown(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchEnd={(e) => handlePointerUp(e.changedTouches[0].clientX, e.changedTouches[0].clientY)}
      >
        <BoardBackground />
        {grid.map((row, r) =>
          row.map((tile, c) =>
            tile !== 0 ? <Tile key={tile.id} tile={tile} r={r} c={c} /> : null
          )
        )}
      </div>

      <p style={{ textAlign: "center", fontSize: 14, fontWeight: 700, minHeight: 20, margin: "12px 0 0", color: gameOver ? "#a32d2d" : "#0f6e56" }}>
        {status}
      </p>

      {pendingRank !== null && (
        <form onSubmit={handleSubmitRank} style={{ marginTop: 12, display: "flex", gap: 8, justifyContent: "center", alignItems: "center" }}>
          <input
            autoFocus
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="이름 입력"
            maxLength={12}
            style={{ fontSize: 13, padding: "6px 10px", borderRadius: 7, border: "1px solid #bbada0", outline: "none", width: 120 }}
          />
          <button type="submit" style={{ fontSize: 13, padding: "6px 12px", borderRadius: 7, border: "none", background: "#8f7a66", color: "white", cursor: "pointer" }}>
            등록
          </button>
          <button type="button" onClick={dismissRank} style={{ fontSize: 13, padding: "6px 10px", borderRadius: 7, border: "1px solid #ddd", background: "transparent", color: "#9a9a93", cursor: "pointer" }}>
            건너뛰기
          </button>
        </form>
      )}

      <p style={{ textAlign: "center", fontSize: 12, color: "#9a9a93", margin: "8px 0 0" }}>
        보드를 클릭한 채 드래그하거나 방향키로 조작하세요
      </p>

      {showRanking && <RankingBoard ranking={ranking} onClear={clearRanking} />}
    </div>
  );
}
