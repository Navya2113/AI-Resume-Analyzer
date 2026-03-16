import React from "react";

const ReportTable = ({ reports }) => {
  return (
    <div className="report-table-container">
      <table className="report-table">
        <thead>
          <tr>
            <th>Report Name</th>
            <th>Target Role</th>
            <th>Status</th>
            <th>Score</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr key={report.id}>
              <td>
                <div className="report-name">
                  <div className="report-title">{report.name}</div>
                  <div className="report-sample">{report.sample}</div>
                </div>
              </td>
              <td>{report.targetRole}</td>
              <td>
                <span
                  className={`status-badge ${report.status === "Ready" ? "status-ready" : "status-progress"
                    }`}
                >
                  {report.status}
                </span>
              </td>
              <td className="score-cell">{report.score}</td>
              <td>{report.date}</td>
              <td>
                <div className="actions">
                  {report.status === "Ready" && (
                    <>
                      <button className="link-btn">See Report</button>
                      <button className="menu-btn">⋮</button>
                    </>
                  )}
                  {report.status === "In Progress" && (
                    <div className="progress-text">--</div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReportTable;
