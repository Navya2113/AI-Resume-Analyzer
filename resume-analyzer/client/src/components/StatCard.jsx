import React from "react";

const StatCard = ({ label, value, change, icon, color, isNegative }) => {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="stat-content">
        <div className={`stat-change ${isNegative ? "negative" : ""}`}>
          {isNegative ? "📉" : "📈"} {change}
        </div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
};

export default StatCard;
