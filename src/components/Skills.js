import React from "react";
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa";

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>

      {/* Logos */}
      <div className="skills-logos">
        <FaJava size={40} />
        <FaPython size={40} />
        <FaHtml5 size={40} />
        <FaCss3Alt size={40} />
        <FaGitAlt size={40} />
      </div>

      <ul className="skills-list">
        <li>Java</li>
        <li>Python</li>
        <li>HTML & CSS</li>
        <li>SQL (Basic)</li>
        <li>GitHub & VS Code</li>
      </ul>
    </section>
  );
}

export default Skills;