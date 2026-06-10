import React from "react";
import "../css/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
<h2 className="logo">
    Nova<span>Digital</span>
</h2>
      <ul>
        <li>Home</li>
        <li>Services</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  )
}

export default Navbar