import React from "react";

const CandidateRow = ({ candidate }) => {
  const getMatchColor = (score) => {
    if (score >= 75) return "#10b981"; // green
    if (score >= 65) return "#f59e0b"; // yellow
    return "#ef4444"; // red
  };

  return (
    <tr className="candidate-row">
      <td>
        <div className="candidate-info">
          <div className="candidate-avatar">
            {candidate.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div className="candidate-details">
            <div className="candidate-name">
              {candidate.name}
              <span className="flag">{candidate.flag}</span>
            </div>
            <div className="candidate-role">{candidate.role}</div>
          </div>
        </div>
      </td>
      <td>
        <div className="skills-list">
          {candidate.skills.map((skill, idx) => (
            <span key={idx} className="skill-tag">
              {skill}
            </span>
          ))}
          {candidate.moreSkills && (
            <span className="skill-more">{candidate.moreSkills}</span>
          )}
        </div>
      </td>
      <td className="experience-cell">{candidate.experience}</td>
      <td>
        <span
          className="ai-match-badge"
          style={{ backgroundColor: getMatchColor(candidate.aiMatch) }}
        >
          {candidate.aiMatch}%
        </span>
      </td>
      <td>
        <a href="#" className="status-link">
          {candidate.status}
        </a>
      </td>
    </tr>
  );
};

const CandidateTable = ({ candidates }) => {
  return (
    <div className="candidate-table-container">
      <table className="candidate-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Skills</th>
            <th>Exp.</th>
            <th>AI Match</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((candidate) => (
            <CandidateRow key={candidate.id} candidate={candidate} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateTable;
