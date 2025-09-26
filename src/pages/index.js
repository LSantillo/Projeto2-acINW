import { useState, useEffect } from "react";

function Light({ color, isOn }) {
  return (
    <div
      style={{
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        backgroundColor: isOn ? color : "gray",
        margin: "0 5px",
      }}
    />
  );
}

export default function App() {
  const [numLights, setNumLights] = useState(3);
  const [speed, setSpeed] = useState(1000);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState("Parado");
  const [score, setScore] = useState({ jogador1: 0, jogador2: 0 });
  const [winner, setWinner] = useState(null);

  useEffect(() => {
    let timer;
    if (phase === "Acendendo") {
      if (step < numLights) {
        timer = setTimeout(() => setStep(step + 1), speed);
      } else {
        timer = setTimeout(() => setPhase("Go"), speed);
      }
    }
    return () => clearTimeout(timer);
  }, [phase, step, speed, numLights]);

  function startGame() {
    setStep(0);
    setPhase("Acendendo");
    setWinner(null);
  }

  function handleClick(player) {
    if (phase === "Go" && !winner) {
      setWinner(player);
      setScore((prev) => ({
        ...prev,
        [player]: prev[player] + 1,
      }));
      setPhase("Parado");
    }
  }

  const isGo = phase === "Go";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "40px" }}>
        Projeto 2 – Jogo de Reflexo
      </h1>

      <div style={{ width: "300px", marginBottom: "30px" }}>
        <div style={{ marginBottom: "20px" }}>
          <label>
            Número de luzes: {numLights}
            <input
              type="range"
              min="1"
              max="10"
              value={numLights}
              onChange={(e) => setNumLights(Number(e.target.value))}
              style={{ width: "100%" }}
            />
          </label>
        </div>
        <div>
          <label>
            Velocidade (ms): {speed}
            <input
              type="range"
              min="200"
              max="2000"
              step="100"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              style={{ width: "100%" }}
            />
          </label>
        </div>
      </div>

      <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
        {Array.from({ length: numLights }).map((_, i) => (
          <Light
            key={i}
            color={isGo ? "green" : "red"}
            isOn={isGo || (phase === "Acendendo" && step > i)}
          />
        ))}
      </div>

      {isGo && (
        <h2 style={{ color: "green", fontSize: "36px", marginBottom: "20px" }}>Go!</h2>
      )}

      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <button
          onClick={() => handleClick("jogador1")}
          style={{
            padding: "12px 25px",
            fontSize: "18px",
            fontWeight: "bold",
            backgroundColor: "#402f5fff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Jogador 1
        </button>
        <button
          onClick={() => handleClick("jogador2")}
          style={{
            padding: "12px 25px",
            fontSize: "18px",
            fontWeight: "bold",
            backgroundColor: "#336657ff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Jogador 2
        </button>
      </div>

      <div style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "30px" }}>
       Jogador 1 : {score.jogador1} / Jogador 2 : {score.jogador2}
      </div>

      <button
        onClick={startGame}
        style={{
          padding: "12px 25px",
          fontSize: "18px",
          fontWeight: "bold",
          backgroundColor: "#198754",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Reiniciar Sequência
      </button>
    </div>
  );
}
