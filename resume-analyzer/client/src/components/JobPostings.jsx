import React, { useState } from "react";
import CandidateTable from "./CandidateTable";

const JobPostings = () => {
  const [activeTab, setActiveTab] = useState("applicants");

  const jobDetails = {
    title: "Demo Job",
    type: "Full Time",
    location: "Hybrid",
    openings: "2 Openings",
    budget: "$5k - $7k Budget",
    skills: "4 Skills",
    date: "Sep, 11 2025",
  };

  const tabs = [
    { id: "applicants", label: "Applicants", count: 180 },
    { id: "vetted", label: "AI Vetted Candidates", count: 1 },
    { id: "screening", label: "Screening", count: 55 },
    { id: "client", label: "Sent to Client", count: 5 },
    { id: "stage3", label: "Stage 3", count: 3 },
  ];

  const candidates = [
    {
      id: 1,
      name: "Preteek Chauhan",
      role: "Software Engineer",
      flag: "🇺🇸",
      skills: ["React", "Node.js", "JavaScript"],
      moreSkills: "+4",
      experience: "2.5yrs",
      aiMatch: 78,
      status: "Invited to AI Interview",
    },
    {
      id: 2,
      name: "Prathamesh Desai",
      role: "Software Engineer",
      flag: "🇮🇳",
      skills: ["MongoDB", "AWS", "Angular"],
      moreSkills: "+3",
      experience: "2.1yrs",
      aiMatch: 68,
      status: "Invited to AI Interview",
    },
    {
      id: 3,
      name: "Amit Singh Tomar",
      role: "Software Development Engineer",
      flag: "🇬🇧",
      skills: ["TypeScript", "CSS", "Next.js"],
      moreSkills: "+6",
      experience: "4.5yrs",
      aiMatch: 64,
      status: "Invited to AI Interview",
    },
  ];

  return (
    <div className="job-postings-container">
      {/* Job Header */}
      <div className="job-header">
        <div className="job-title-section">
          <h1>{jobDetails.title}</h1>
          <div className="job-details-badges">
            <span className="job-detail-badge">{jobDetails.type}</span>
            <span className="job-detail-badge">{jobDetails.location}</span>
            <span className="job-detail-badge">{jobDetails.openings}</span>
            <span className="job-detail-badge">{jobDetails.budget}</span>
            <span className="job-detail-badge">{jobDetails.skills}</span>
          </div>
        </div>
        <div className="job-meta">
          <span className="job-date">{jobDetails.date}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="search-filters">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search" />
          </div>
          <div className="filter-buttons">
            <button className="filter-btn" title="Filter">
              ☰
            </button>
            <button className="filter-btn" title="Sort">
              ◯
            </button>
          </div>
        </div>

        {/* Action Button */}
        <button className="btn-invite">Invite Top 50% M</button>
      </div>

      {/* Candidates Table */}
      <CandidateTable candidates={candidates} />
    </div>
  );
};

export default JobPostings;
