import React from "react";
import "../css/Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials">

      <h2>What Our Clients Say</h2>

      <div className="testimonial-container">

        <div className="testimonial-card">
          <div className="stars">★★★★★</div>

          <p>
            Nova Digital completely transformed
            our online presence. The website looks
            incredible and our customer inquiries
            increased significantly.
          </p>

          <h4>Sarah Johnson</h4>

          <span>Startup Founder</span>
        </div>

        <div className="testimonial-card">
          <div className="stars">★★★★★</div>

          <p>
            Professional, creative and incredibly
            responsive. The team delivered beyond
            expectations and helped us scale
            faster than we imagined.
          </p>

          <h4>Michael Smith</h4>

          <span>Business Owner</span>
        </div>

        <div className="testimonial-card">
          <div className="stars">★★★★★</div>

          <p>
            Outstanding experience from start to
            finish. We saw measurable growth in
            traffic and engagement within weeks.
          </p>

          <h4>Emma Davis</h4>

          <span>Marketing Director</span>
        </div>

      </div>

    </section>
  )
}

export default Testimonials