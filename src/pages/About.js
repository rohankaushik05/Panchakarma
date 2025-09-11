// src/pages/AboutPage.jsx
import React from "react";
import "./About.css";

const AboutPage = () => {
  return (
    <div className="about-page">
      <h1>About Panchkarma</h1>
      <p>
        Panchkarma is a holistic health and wellness platform that helps users manage
        their therapy and health routines. Our mission is to bring the benefits of
        Ayurveda to everyone in a convenient and user-friendly way.
      </p>
      <p>
        Through the app, patients can track their therapy progress, book appointments
        with certified practitioners, and get personalized guidance to achieve
        better health outcomes. Panchkarma combines traditional wisdom with modern
        technology to make wellness accessible to all.
      </p>

      <div className="about-section">
        <h2>Our Vision</h2>
        <p>
          To empower individuals to take control of their health using Ayurveda,
          guided therapies, and personalized wellness tracking.
        </p>
      </div>

      <div className="about-cards">
        <div className="about-card">
          <h3>Track Progress</h3>
          <p>Monitor therapy sessions and see your health improvements over time.</p>
        </div>
        <div className="about-card">
          <h3>Book Appointments</h3>
          <p>Schedule appointments with certified practitioners easily.</p>
        </div>
        <div className="about-card">
          <h3>Holistic Care</h3>
          <p>Receive personalized guidance for overall wellness.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
