import Game2048 from "./Game2048.jsx";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 16px" }}>
      <Game2048 />
    </div>
  );
}
