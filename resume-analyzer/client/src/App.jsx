import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Reports from "./components/Reports";
import JobPostings from "./components/JobPostings";
import ResumeUpload from "./components/ResumeUpload";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("reports");

  return (
    <div className="app">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        {activePage === "reports" && <Reports />}
        {activePage === "resumes" && (
          <div className="page-container">
            <h1>Resumes</h1>
            <ResumeUpload />
          </div>
        )}
        {activePage === "jobPostings" && <JobPostings />}
        {activePage === "dashboard" && <Dashboard />}
      </main>
    </div>
  );
}

export default App;