import { useState } from "react";
import { enterFullscreen, useLandscape } from "./hooks/useLandscape";

const TARGET_SCORE = 100;
const INITIAL_STATS = [0, 0];

export default function App() {
  // Enhancing user experience
  const isLandscape = useLandscape();

  // App logic
  const [stats, setStats] = useState(INITIAL_STATS);
  const [currScore, setCurrScore] = useState(0);
  const [activePlayer, setActivePlayer] = useState(0); // 0 or 1
  const [winner, setWinner] = useState(null); // 1 or 2
  const [dice, setDice] = useState(null);

  const isRunning = winner === null;

  function resetGame() {
    setStats([0, 0]);
    setCurrScore(0);
    setActivePlayer(0);
    setWinner(null);
    setDice(null);
  }

  function rollDice() {
    if (!isRunning) return;

    const roll = Math.floor(Math.random() * 6) + 1;
    setDice(roll);

    if (roll === 1) {
      setCurrScore(0);
      setActivePlayer((p) => (p === 0 ? 1 : 0));
    } else {
      setCurrScore((score) => score + roll);
    }
  }

  function hold() {
    if (!isRunning) return;

    setStats((prevStats) => {
      const newStats = [...prevStats];
      const newScore = newStats[activePlayer] + currScore;
      newStats[activePlayer] = newScore;

      if (newScore >= TARGET_SCORE) {
        setWinner(activePlayer + 1);
      } else {
        setActivePlayer((p) => (p === 0 ? 1 : 0));
      }

      return newStats;
    });

    setCurrScore(0);
  }

  return (
    <>
      {isLandscape && !document.fullscreenElement && (
        <button
          onClick={enterFullscreen}
          style={{
            position: "fixed",
            bottom: "2rem",
            right: "2rem",
            zIndex: 10000,
            padding: "1rem 2rem",
            fontSize: "1.6rem",
          }}
        >
          ⛶ Fullscreen
        </button>
      )}

      <main className="game">
        <Player
          playerNum={1}
          score={stats[0]}
          currScore={currScore}
          isActive={activePlayer === 0}
          isWinner={winner === 1}
        />

        <Player
          playerNum={2}
          score={stats[1]}
          currScore={currScore}
          isActive={activePlayer === 1}
          isWinner={winner === 2}
        />

        <GameButton
          emoji="🔄"
          text="New Game"
          className="btn--new"
          onClick={resetGame}
        />
        <Dice value={dice} />

        <GameButton
          emoji="🎲"
          text="Roll Dice"
          className="btn--roll"
          onClick={rollDice}
        />
        <GameButton
          emoji="📥"
          text="Hold"
          className="btn--hold"
          onClick={hold}
        />
      </main>
    </>
  );
}

function Player({ playerNum, score, currScore, isActive, isWinner }) {
  return (
    <section
      className={`player player--${playerNum} ${
        isActive ? "player--active" : ""
      } ${isWinner ? "player--winner" : ""}`}
    >
      <div className="player-score">
        <h2 className="name">Player {playerNum}</h2>
        <p className="score">{score}</p>
      </div>
      <div className="current">
        <p className="current-label">Current</p>
        <p className="current-score">{isActive ? currScore : 0}</p>
      </div>
    </section>
  );
}

function GameButton({ emoji, text, className, onClick }) {
  return (
    <button className={`btn ${className}`} onClick={onClick}>
      {emoji} {text}
    </button>
  );
}

function Dice({ value }) {
  if (!value) return null;

  return (
    <img
      className="dice"
      src={`dices/dice-${value}.png`}
      alt={`Dice rolled: ${value}`}
    />
  );
}
