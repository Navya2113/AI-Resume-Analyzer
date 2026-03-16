import React from "react";

const SkillsList = ({ skills }) => {

  if (skills.length === 0) {
    return <p>No skills detected yet.</p>;
  }

  return (
    <div className="skills-box">
      <h3>Detected Skills</h3>

      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsList;