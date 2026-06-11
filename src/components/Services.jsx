import React from "react";
import "../css/Services.css";
import { FaCode, FaSearch, FaBullhorn } from "react-icons/fa";


function Services() {
  return (
    <section id="services" className="services">
      <h2>Our Services</h2>

      <div className="service-cards">

        <div className="card">
          <FaCode className="service-icon" />
          <h3>Web Development</h3>
          <p>
            Fast, responsive and modern websites
            built with the latest technologies.
          </p>
        </div>

        <div className="card">
          <FaSearch className="service-icon" />
          <h3>SEO Optimization</h3>
          <p>
            Improve visibility and rank higher
            on search engines.
          </p>
        </div>

        <div className="card">
          <FaBullhorn className="service-icon" />
          <h3>Digital Marketing</h3>
          <p>
            Reach new customers and grow your
            business through targeted campaigns.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Services;