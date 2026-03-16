const skills = [
  "java",
  "python",
  "react",
  "javascript",
  "html",
  "css",
  "node",
  "sql",
  "mongodb",
  "git"
];

export function analyzeResume(text) {

  const lowerText = text.toLowerCase();

  const foundSkills = skills.filter(skill =>
    lowerText.includes(skill)
  );

  const score = Math.min(foundSkills.length * 10, 100);

  return {
    score,
    foundSkills
  };
}