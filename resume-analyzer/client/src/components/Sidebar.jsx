import React from "react";

const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { id: "reports", label: "Reports", icon: "📊" },
    { id: "resumes", label: "Resumes", icon: "📄" },
    { id: "jobPostings", label: "Job Postings", icon: "🏢" },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">🔍</span>
          <div className="logo-text">
            <div className="logo-title">TechResume</div>
            <div className="logo-subtitle" style={{ display: "none" }}></div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="demo-mode-button">
          <span className="info-icon">ℹ️</span> Demo Mode
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
