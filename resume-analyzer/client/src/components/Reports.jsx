import React, { useState } from "react";
import ReportTable from "./ReportTable";
import ReportGauges from "./ReportGauges";

const Reports = () => {
  const [reports] = useState([
    {
      id: 1,
      name: "Resume Report #10",
      sample: "John Sample, BS - EnglishStaff",
      targetRole: "Data Scientist",
      status: "In Progress",
      score: "--",
      date: "June 5, 2025",
    },
    {
      id: 2,
      name: "Resume Report #9",
      sample: "John Sample, DS_ResuMe.pdf",
      targetRole: "Senior Data Scientist",
      status: "Ready",
      score: "85%",
      date: "June 4, 2025",
    },
    {
      id: 3,
      name: "Resume Report #8",
      sample: "John Sample",
      targetRole: "Data",
      status: "Ready",
      score: "54%",
      date: "May 28, 2025",
    },
    {
      id: 4,
      name: "Resume Report #7",
      sample: "John Sample",
      targetRole: "Basic Machine",
      status: "Ready",
      score: "45%",
      date: "May 27, 2025",
    },
    {
      id: 5,
      name: "Resume Report #6",
      sample: "John Sample",
      targetRole: "Machine Learning Engineer",
      status: "Ready",
      score: "40%",
      date: "May 27, 2025",
    },
  ]);

  const reportMetrics = [
    { title: "Keyword Analysis", score: 58, color: "#EF4444" },
    { title: "Job Fit", score: 85, color: "#10B981" },
    { title: "Achievements and Impact", score: 72, color: "#F59E0B" },
    { title: "Format and ATS Readiness", score: 87, color: "#10B981" },
  ];

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h1>Reports</h1>
        <button className="btn-primary">+ Run New Report</button>
      </div>

      <div className="reports-content">
        <div className="reports-section">
          <ReportTable reports={reports} />
        </div>

        <div className="report-details">
          <ReportGauges metrics={reportMetrics} />
        </div>
      </div>
    </div>
  );
};

export default Reports;
