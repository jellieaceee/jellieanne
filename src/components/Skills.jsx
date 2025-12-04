import React from "react";
import "../styles/global.css";

const skillsData = [
  { name: "React", percent: 85 },
  { name: "Javascript", percent: 80 },
  { name: "Figma", percent: 90 },
  { name: "HTML", percent: 95 },
  { name: "C#", percent: 80 },
  { name: "CSS", percent: 92 },
];

const Skills = () => (
  <section className="skills-section">
    <h2 className="skills-heading">My Skills</h2>
    <p className="skills-subtitle">The technologies and tools frequently used by the developer in daily projects.</p>

    <div className="skills-grid">
      {skillsData.map((skill) => (
        <div key={skill.name} className="skill-card">
          <h3>{skill.name}</h3>

          <div className="skill-bar-container">
            <div
              className="skill-bar-fill"
              style={{ width: `${skill.percent}%` }}
            ></div>
          </div>

          <div className="skill-percentage">{skill.percent}%</div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
