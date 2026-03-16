import React from "react";
import StatCard from "./StatCard";
import ChartComponent from "./ChartComponent";

const Dashboard = () => {
  const stats = [
    { label: "Total Resumes", value: 0, change: "+12%", icon: "📋", color: "#A855F7" },
    { label: "Analyzed Candidates", value: 0, change: "+8%", icon: "👤", color: "#0EA5E9" },
    { label: "Avg. Match Score", value: "0%", change: "+5%", icon: "⭐", color: "#10B981" },
    { label: "Avg. Processing Time", value: "0 days", change: "-2 days", icon: "⏱️", color: "#F97316", isNegative: true },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>ATS Resume Analyzer</h1>
          <p>AI-powered recruitment insights and candidate analysis.</p>
        </div>
        <div className="header-actions">
          <button className="demo-mode-btn">
            ℹ️ Demo<br />Mode
          </button>
          <div className="checking">Checking...</div>
          <button className="refresh-btn">🔄</button>
          <div className="timestamp">Updated: 10:40:42 PM</div>
        </div>
      </div>

      <div className="demo-mode-banner">
        <div className="banner-content">
          <h3>ℹ️ Demo Mode Active</h3>
          <p>You're experiencing the full ATS interface with realistic demo data. All features are functional for testing and exploration.</p>
          <div className="banner-features">
            <div className="feature">✓ Interactive UI demonstration</div>
            <div className="feature">✓ Realistic mock analysis results</div>
            <div className="feature">✓ File upload simulation</div>
            <div className="feature">✓ Chart visualizations</div>
          </div>
          <div className="banner-footer">
            <span className="setup-text">Want real AI analysis? Set up the Python backend</span>
            <button className="setup-btn">Connecting...</button>
            <button className="guide-btn">Setup Guide</button>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="charts-grid">
        <ChartComponent title="Monthly Applications" type="line" />
        <ChartComponent title="Top Skills Detected" type="bar" />
      </div>
    </div>
  );
};

export default Dashboard;
