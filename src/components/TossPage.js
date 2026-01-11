import { useState } from "react";
import MainPage from "./MainPage";
import "./Overall.css";

export default function TossPage({ name1, name2, onReset }) {
  const [winner, setWinner] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [choice, setChoice] = useState("");
  const [showMain, setShowMain] = useState(false);

  const handleFlip = () => {
    const players = [name1, name2];
    const randomWinner = players[Math.floor(Math.random() * players.length)];
    setWinner(randomWinner);
    setShowModal(true);
  };

  const handleOk = () => {
    if (!choice) {
      alert("Select Batting or Bowling!");
      return;
    }
    setShowMain(true);
  };

  if (showMain)
    return (
      <MainPage
        name1={name1}
        name2={name2}
        winner={winner}
        choice={choice}
        onReset={onReset} 
      />
    );

  return (
    <div className="bg-cricket d-flex justify-content-center align-items-center">
      <div className="card card-gradient shadow-lg rounded-4 p-4 text-center w-100" style={{ maxWidth: "400px" }}>
        <h1 className="mb-4 fw-bold text-success">Toss Page</h1>
        <p className="fw-semibold text-dark">{name1} vs {name2}</p>
        <button className="btn btn-success btn-lg w-100 mt-3" onClick={handleFlip}>
          Flip
        </button>
      </div>

      {showModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content modal-gradient rounded-4 shadow-lg text-center p-3">
              <div className="modal-header justify-content-center border-0">
                <h5 className="modal-title fw-bold text-primary">Toss Result</h5>
              </div>
              <div className="modal-body">
                <p className="fs-5 fw-semibold">{winner} wins the toss!</p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className={`btn btn-outline-primary ${choice === "Batting" && "btn-primary text-white"}`}
                    onClick={() => setChoice("Batting")}
                  >
                    Batting
                  </button>
                  <button
                    className={`btn btn-outline-success ${choice === "Bowling" && "btn-success text-white"}`}
                    onClick={() => setChoice("Bowling")}
                  >
                    Bowling
                  </button>
                </div>
              </div>
              <div className="modal-footer justify-content-center border-0">
                <button className="btn btn-warning btn-lg w-50" onClick={handleOk}>OK</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
