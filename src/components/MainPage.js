import { useState } from "react";
import "./Overall.css";

export default function MainPage({ name1, name2, winner, choice, onReset }) {
  const [battingPlayer, setBattingPlayer] = useState(choice === "Batting" ? winner : winner === name1 ? name2 : name1);
  const bowlingPlayer = battingPlayer === name1 ? name2 : name1;

  const [scores, setScores] = useState({ [name1]: 0, [name2]: 0 });
  const [lastBall, setLastBall] = useState({ [name1]: "-", [name2]: "-" });
  const [innings, setInnings] = useState(1);
  const [gameOver, setGameOver] = useState(false);
  const [msg, setMsg] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [finalWinner, setFinalWinner] = useState("");

  const handleGo = () => {
    if (gameOver) return;

    const batNum = Math.floor(Math.random() * 6) + 1;
    const bowlNum = Math.floor(Math.random() * 6) + 1;

    setLastBall((prev) => ({
      ...prev,
      [battingPlayer]: batNum,
      [bowlingPlayer]: bowlNum,
    }));

    if (batNum === bowlNum) {
      setMsg(`${battingPlayer} is OUT!`);
      if (innings === 1) {
        setBattingPlayer(bowlingPlayer);
        setInnings(2);
        setMsg(`Now ${bowlingPlayer} is batting. Target: ${scores[battingPlayer] + 1}`);
      } else {
        setFinalWinner(scores[name2] > scores[name1] ? name2 : name1);
        setShowPopup(true);
        setGameOver(true);
      }
    } else {
      setScores((prev) => ({
        ...prev,
        [battingPlayer]: prev[battingPlayer] + batNum,
      }));

      if (innings === 2 && scores[battingPlayer] + batNum > scores[bowlingPlayer]) {
        setFinalWinner(battingPlayer);
        setGameOver(true);
        setShowPopup(true);
      } else {
        setMsg(`${battingPlayer} scored ${batNum}`);
      }
    }
  };

  const handleGameOverOk = () => {
    setShowPopup(false);
    onReset();
  };

  return (
    <div className="bg-cricket d-flex flex-column align-items-center p-3">
      <div className="card shadow-lg rounded-4 text-center mb-3 w-100" style={{ maxWidth: "500px" }}>
        <h2 className="fw-bold text-warning mt-3">Scores</h2>
        <p className="fs-5 fw-semibold">{name1}: {scores[name1]} | {name2}: {scores[name2]}</p>
      </div>

      <div className="card shadow-lg rounded-4 text-center w-100" style={{ maxWidth: "500px" }}>
        <h3 className="fw-semibold mt-3 text-primary">{battingPlayer} is Batting</h3>
        <h5 className="fw-semibold text-muted">{bowlingPlayer} is Bowling</h5>

        <div className="my-3">
          <button className="btn btn-warning btn-lg w-25 shadow-sm" onClick={handleGo} disabled={gameOver}>GO</button>
        </div>

        <p className="fs-5 fw-semibold">{msg}</p>

        <div className="d-flex justify-content-around mt-3 mb-3">
          <div>
            <h6 className="fw-bold text-success">{name1} Last Ball:</h6>
            <p className="fs-5">{lastBall[name1]}</p>
          </div>
          <div>
            <h6 className="fw-bold text-success">{name2} Last Ball:</h6>
            <p className="fs-5">{lastBall[name2]}</p>
          </div>
        </div>
      </div>

      {showPopup && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content modal-gradient rounded-4 shadow-lg text-center p-3">
              <div className="modal-header justify-content-center border-0">
                <h5 className="modal-title fw-bold text-warning">Game Over</h5>
              </div>
              <div className="modal-body">
                <p className="fs-5 fw-bold text-primary">{finalWinner} Wins the Game!</p>
              </div>
              <div className="modal-footer justify-content-center border-0">
                <button className="btn btn-success btn-lg w-50 shadow-sm" onClick={handleGameOverOk}>OK</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
