import React from "react";
import "../css/Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">

      <h2>Let's Build Something Amazing</h2>

      <p>
        Ready to grow your business?
        Get in touch with our team today.
      </p>

      <form>

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <textarea
          rows="6"
          placeholder="Tell us about your project"
        ></textarea>

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  )
}

export default Contact