import React from "react";

const ScoreCard = ({ score }) => {

  return (
    <div className="score-card">
      <h2>ATS Score</h2>
      <h1>{score}%</h1>
    </div>
  );
};

export default ScoreCard;