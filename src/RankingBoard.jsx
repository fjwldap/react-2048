export default function RankingBoard({ ranking, onClear }) {
  const medalColor = (i) => (i === 0 ? "#f59563" : i === 1 ? "#8f7a66" : i === 2 ? "#a0522d" : "#9a9a93");

  return (
    <div style={{ marginTop: 24, borderTop: "1px solid #ddd", paddingTop: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: "#6b6b66" }}>랭킹</span>
        {ranking.length > 0 && (
          <button
            onClick={onClear}
            style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, border: "1px solid #ddd", background: "transparent", color: "#9a9a93", cursor: "pointer" }}
          >
            초기화
          </button>
        )}
      </div>

      {ranking.length === 0 ? (
        <p style={{ textAlign: "center", color: "#bbb", fontSize: 13, margin: "12px 0" }}>아직 기록이 없습니다.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              {["#", "이름", "점수", "날짜"].map((h, i) => (
                <th key={h} style={{ color: "#9a9a93", fontWeight: 500, padding: "2px 6px", textAlign: i === 0 ? "center" : i <= 1 ? "left" : "right", borderBottom: "1px solid #eee" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ranking.map((entry, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f5f5f0" }}>
                <td style={{ textAlign: "center", padding: "6px", color: medalColor(i), fontWeight: i < 3 ? 700 : 400 }}>{i + 1}</td>
                <td style={{ padding: "6px", fontWeight: i < 3 ? 700 : 400, color: "#1a1a18" }}>{entry.name}</td>
                <td style={{ textAlign: "right", padding: "6px", fontWeight: 700, color: "#8f7a66" }}>{entry.score.toLocaleString()}</td>
                <td style={{ textAlign: "right", padding: "6px", color: "#bbb", fontSize: 11 }}>{entry.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
