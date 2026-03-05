import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero">
      <motion.img
        src={profile}
        alt="profile"
        className="profile-img"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      />

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Hi, I'm <span>Leela Sri K R</span>
      </motion.h1>

      <p>
        Computer Science Engineering Student | Full Stack Developer |
        AI Enthusiast
      </p>
    </section>
  );
}

export default Hero;