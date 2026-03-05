import React from "react";
import photo from "../assets/yourphoto.jpg";

function About() {
  return (
    <section id="about" className="section about-section">
      
      {/* NAME CENTERED */}
      <h1 className="main-name">LEELA SRI K R</h1>

      <div className="about-container">
        <img src={photo} alt="Profile" className="profile-img" />

        <div className="about-info">
          <p><strong>Email:</strong> leelasriramesh15@gmail.com</p>
          <p><strong>Phone:</strong> 8903935350</p>
          <p><strong>Location:</strong> Tirupattur</p>

          <p>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/leela-sri-ramesh-48a26a2a1"
              target="_blank"
              rel="noopener noreferrer"
            >
              View My LinkedIn
            </a>
          </p>

          <p className="about-description">
            A passionate Computer Science Engineering student specializing in 
            Full Stack Development and Artificial Intelligence. I enjoy building 
            responsive web applications and solving real-world problems using 
            Java, Python, and modern web technologies.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;