import React from "react";

const CircularGauge = ({ title, score, color }) => {
  const circumference = 2 * Math.PI * 45; // radius = 45
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="gauge-card">
      <h3>{title}</h3>
      <div className="gauge-container">
        <svg className="gauge-svg" viewBox="0 0 120 120">
          {/* Background circle */}
          <circle
            cx="60"
            cy="60"
            r="45"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="60"
            cy="60"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
            className="gauge-progress"
          />
        </svg>
        <div className="gauge-text">
          <span className="gauge-score">{score}%</span>
        </div>
      </div>
    </div>
  );
};

const ReportGauges = ({ metrics }) => {
  return (
    <div className="gauges-grid">
      {metrics.map((metric, index) => (
        <CircularGauge
          key={index}
          title={metric.title}
          score={metric.score}
          color={metric.color}
        />
      ))}
    </div>
  );
};

export default ReportGauges;
