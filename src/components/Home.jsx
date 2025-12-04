import React from "react";
import "../styles/global.css";

const Home = ({ setActiveSection }) => (
  <section className="home-section">
    <div className="home-container">
      {/* Left side: Text */}
      <div className="home-text">
        <h3>Hi there!</h3>
        <h1>It's JELLIE ANNE</h1>
        <h2>Web Developer</h2>
        <p>
          An IT student eager to learn and apply new skills. Passionate to grow,
          mold more, and face challenges. Welcome to my homepage. This is where I share my work, ideas, and updates. Feel free to look around.
        </p>
        <button
          className="cta-button"
          onClick={() => setActiveSection("about")}
        >
          Learn More!
        </button>
      </div>

      {/* Right side: Image */}
      <div className="home-image">
        <img
          src="/jellie.jpg"
          alt="Jellie Anne Profile"
          className="profile-image"
        />
      </div>
    </div>
  </section>
);

export default Home;
