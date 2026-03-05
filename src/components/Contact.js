import React, { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${name}, your message has been sent!`);
    setName("");
    setMessage("");
  };

  return (
    <section id="contact" className="section center-section">

      {/* Contact Links */}
      <div className="contact-links">
        <p>Email: <a href="mailto:leelasriramesh15@gmail.com">leelasriramesh15@gmail.com</a></p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/leela-sri-ramesh-48a26a2a1" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a></p>
        <p>GitHub: <a href="https://github.com/Leela-giuf" target="_blank" rel="noopener noreferrer">GitHub Profile</a></p>
      </div>

      {/* Resume Button */}
      <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
        <button className="resume-btn">View My Resume</button>
      </a>

      <h3>Send Me a Message</h3>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Your Message"
          value={message}
          required
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;