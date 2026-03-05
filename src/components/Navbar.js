import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Leela Sri</h2>
      <div className="nav-links">
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
        <a href="/resume.pdf" target="_blank" rel="noreferrer">
          Resume
        </a>
      </div>
    </nav>
  );
}

export default Navbar;