import React from 'react'

const skillsData = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "React", level: 80 },
  { name: "MySQL", level: 70 },
  { name: "Spring Boot", level: 55 },
];

function Skills() {
  // Function to pick color based on percentage
  const getColor = (level) => {
    if (level >= 80) return "#015b12ff"; // Green
    if (level >= 50) return "#c54d02ff"; // Orange
    return "#f44336"; // Red
  };

  return (
    <section className="skills-section">
      <h1 className="skills-title">My Skills</h1>
      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="circle">
              <svg>
                <circle className="bg" cx="60" cy="60" r="50"></circle>
                <circle
                  className="progress"
                  cx="60"
                  cy="60"
                  r="50"
                  style={{
                    strokeDashoffset: 314 - (314 * skill.level) / 100,
                    stroke: getColor(skill.level),
                  }}
                ></circle>
              </svg>
              <div className="skill-level">{skill.level}%</div>
            </div>
            <div className="skill-name">{skill.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
