import { useState } from "react";
import TossPage from "./TossPage";
import "./Overall.css";

export default function NamePage() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [showToss, setShowToss] = useState(false);

  
  const resetGame = () => {
    setName1("");
    setName2("");
    setShowToss(false);
  };

  const GoToToss = () => {
    if (!name1.trim() || !name2.trim()) {
      alert("Please enter names for both players!");
      return;
    }
    setShowToss(true);
  };

  if (showToss)
    return (
      <TossPage
        name1={name1}
        name2={name2}
        onReset={resetGame} 
      />
    );

  return (
    <div className="bg-cricket d-flex justify-content-center align-items-center">
      <div className="card card-gradient shadow-lg p-4 rounded-4 w-100" style={{ maxWidth: "400px" }}>
        <h1 className="text-center mb-4 fw-bold text-warning">🏏 HandCricket Game</h1>

        <div className="mb-3">
          <label className="form-label fw-semibold text-dark">Player One</label>
          <input
            className="form-control form-control-lg"
            value={name1}
            onChange={(e) => setName1(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold text-dark">Player Two</label>
          <input
            className="form-control form-control-lg"
            value={name2}
            onChange={(e) => setName2(e.target.value)}
          />
        </div>

        <button className="btn btn-warning btn-lg w-100 mt-3 shadow-sm" onClick={GoToToss}>
          Start Toss
        </button>
      </div>
    </div>
  );
}
