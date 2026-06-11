import React from "react";
import "../css/About.css";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-content">

        <div className="about-left">
          <h2>Why Choose Nova Digital?</h2>

          <p>
            We combine creativity, technology and
            strategy to help businesses stand out in
            a competitive digital world.
          </p>

          <p>
            From modern websites to marketing
            solutions, we focus on delivering real
            results that help brands grow faster.
          </p>

          <button className="about-btn">
            Learn More
          </button>
        </div>

        <div className="about-right">

          <div className="about-card">
            <h3>500+</h3>
            <p>Projects Delivered</p>
          </div>

          <div className="about-card">
            <h3>98%</h3>
            <p>Client Satisfaction</p>
          </div>

          <div className="about-card">
            <h3>24/7</h3>
            <p>Dedicated Support</p>
          </div>

          <div className="about-card">
            <h3>5+</h3>
            <p>Years Experience</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;