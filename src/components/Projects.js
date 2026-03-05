import React from "react";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="card">
        <h3>Smart Waste Monitoring System using IoT</h3>
        <p>
          Designed and implemented an IoT-based waste management system 
          using sensors and microcontrollers to monitor garbage levels 
          in real-time. The system sends alerts when bins are full, 
          improving city cleanliness and operational efficiency.
        </p>
        <p>
          Technologies Used: IoT Sensors, Microcontrollers, Embedded Systems
        </p>
      </div>

      <div className="card">
        <h3>Mental Health Coach - AI</h3>
        <p>
          Developed a web-based AI platform that provides empathetic 
          conversations, mood tracking, and guided self-care exercises. 
          Implemented Natural Language Processing to analyze user emotions 
          and provide meaningful insights.
        </p>
        <p>
          Technologies Used: NLP, Python, Web Technologies
        </p>
      </div>
    </section>
  );
}

export default Projects;