import React from "react";
import "../styles/global.css";

const About = () => (
  <section className="about-section">
    <div className="about-container">
      <h1 className="about-heading">About Me</h1>
      <p className="about-description">
        I am a Bachelor of Science in Information Technology student, passionate about developing my skills and applying them in real-world work environments. I am eager to contribute and make an impact in the field of IT.
      </p>

      <div className="about-buttons">
        <a
          href="https://drive.google.com/file/d/1QtS7GLcKF9ZYEAMuwVdkezq4mesHSbz4/view?usp=drivesdk"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          View Resume
        </a>
      </div>

      <p className="about-note">
        Updated December 2025 • PDF
      </p>
    </div>
  </section>
);

export default About;
