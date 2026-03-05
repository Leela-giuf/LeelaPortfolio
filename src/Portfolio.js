import React, { useState } from "react";
import "./App.css";
import photo from "./assets/profile.jpg";
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa";

function Portfolio() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${name}, your message has been sent!`);
    setName("");
    setMessage("");
  };

  return (
    <div className="portfolio-container">

      {/* PROFILE SECTION */}
      <section className="profile-section">
        <img src={photo} alt="Profile" className="profile-img" />
        <h1>LEELA SRI K R</h1>
        <p className="about-text">
          A detail-oriented engineering graduate with strong problem-solving skills,
          aiming to apply technical knowledge and hands-on experience to deliver
          efficient and innovative solutions. Skilled in building responsive web
          applications, developing Java-based solutions, and leveraging AI tools for
          automation and problem-solving.
        </p>
        {/* CONTACT INFO */}
<section className="section center-section">
  <h2 className="section-title">Contact Information</h2>

  <p>Email: <a href="mailto:leelasriramesh15@gmail.com">leelasriramesh15@gmail.com</a></p>
  <p>📞 8903935350</p>
  <p>📍 Tirupattur</p>
  <p>LinkedIn: <a href="https://www.linkedin.com/in/leela-sri-ramesh-48a26a2a1" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a></p>
  <p>GitHub: <a href="https://github.com/Leela-giuf" target="_blank" rel="noopener noreferrer">GitHub Profile</a></p>
  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
    <button className="resume-btn">VIEW MY RESUME</button>
  </a>
</section>
      </section>

      {/* PROFILE DETAILS */}
      <section className="section">
  <h2 className="section-title">Profile</h2>
  <p>
    I am a motivated and detail-oriented computer science graduate with hands-on
    experience in full-stack web development and AI-driven solutions. I enjoy
    building efficient, scalable applications and leveraging emerging technologies
    to solve real-world problems. Passionate about continuous learning, innovation,
    and applying technical expertise to deliver impactful projects.
  </p>
</section>

      {/* INTERNSHIPS */}
      <section className="section">
        <h2 className="section-title">Internships</h2>

        <p><b>IntrnForte - Full Stack Development</b> (07/2024 – 09/2024)</p>
        <p>Developed and maintained full-stack web applications using HTML, CSS, JavaScript, and modern frameworks.</p>

        <p><b>IntrnForte - AI with ChatGPT</b> (08/2024 – 09/2024)</p>
        <p>Designed and optimized AI-driven prompts to generate accurate, context-aware responses for various use cases.</p>

        <p><b>Tech Power Solutions - Java</b> (05/2025 – 06/2025)</p>
        <p>Developed and tested Java-based applications following object-oriented programming principles.</p>
      </section>

      {/* EDUCATION */}
      <section className="section">
        <h2 className="section-title">Education</h2>
        <p><b>B.E Computer Science and Engineering</b> | Panimalar Engineering College | 2023 – 2027</p>
        <p><b>HSC</b> | Vailankanni Public School (CBSE) | 2021 – 2023</p>
        <p><b>SSLC</b> | Vailankanni Public School (CBSE) | 2019 – 2020</p>
      </section>

      {/* COURSES */}
<section className="section center-section">
  <h2 className="section-title">Courses Completed</h2>
  <p>NPTEL | NASSCOM | Infosys Springboard | Coursera</p>
</section>
      {/* PROJECTS */}
      <section className="section">
        <h2 className="section-title">Projects</h2>

        <p><b>Smart Waste Monitoring System using IoT</b></p>
        <p>Used IoT sensors and microcontroller to detect waste levels and send real-time alerts for efficient waste management.</p>

        <p><b>Mental Health Coach - AI</b></p>
        <p>A web-based AI mental health coaching platform that provides empathetic conversations, mood tracking, guided self-care exercises, and mental wellness insights using Natural Language Processing.</p>
      </section>

      {/* SKILLS */}
      <section className="section">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          <div className="skill-item">
            <FaJava size={40} />
            <p>Java</p>
          </div>
          <div className="skill-item">
            <FaPython size={40} />
            <p>Python</p>
          </div>
          <div className="skill-item">
            <FaHtml5 size={40} />
            <p>HTML</p>
          </div>
          <div className="skill-item">
            <FaCss3Alt size={40} />
            <p>CSS</p>
          </div>
          <div className="skill-item">
            <FaGitAlt size={40} />
            <p>Git</p>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section">
        <h2 className="section-title">Certifications</h2>
        <ul>
          <li>Nasscom Acquiring Data</li>
          <li>British Council Aptis Esol</li>
          <li>Nasscom Cybersecurity Analysis & Design</li>
          <li>AWS Cloud Practitioner Essentials</li>
          <li>NPTEL Introduction to Machine Learning</li>
          <li>IBM Artificial Intelligence Fundamentals</li>
        </ul>
      </section>

      
{/* INTERPERSONAL SKILLS */}
<section className="section center-section">
  <h2 className="section-title">Interpersonal Skills</h2>
  <p>Time Management | Team Work & Leadership | Decision-making</p>
</section>

    {/* LANGUAGES */}
<section className="section center-section">
  <h2 className="section-title">Languages</h2>
  <p>English | Tamil | Telugu | Hindi | Kannada</p>
</section>
      {/* CONTACT FORM */}
      <section className="section">
        <h2 className="section-title">Send Me a Message</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            placeholder="Your Message"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit">Send Message</button>
        </form>
      </section>

    </div>
  );
}

export default Portfolio;