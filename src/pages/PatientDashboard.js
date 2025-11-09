import React, { useEffect, useState } from "react";
import "./PatientDashboard.css";

export default function PatientDashboard() {
  const [user, setUser] = useState(null);

  // Simulate fetching logged-in user
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) {
    return <p className="loading">Loading Dashboard...</p>;
  }

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Welcome, {user.fullName} 👋</h1>
      <p className="dashboard-subtitle">Here’s your patient overview</p>

      {/* Upcoming Session */}
      <section className="dashboard-card upcoming">
        <h2>📅 Next Therapy Session</h2>
        <div className="card-content">
          <p><strong>Date:</strong> 15th Sept 2025</p>
          <p><strong>Time:</strong> 10:00 AM</p>
          <p><strong>Therapy:</strong> Panchakarma - Abhyanga</p>
          <p><strong>Doctor:</strong> Dr. Sharma</p>
        </div>
      </section>

      {/* Previous Sessions */}
      <section className="dashboard-card">
        <h2>📝 Previous Sessions</h2>
        <ul>
          <li>10th Sept - Shirodhara (Dr. Patel)</li>
          <li>5th Sept - Abhyanga (Dr. Sharma)</li>
          <li>1st Sept - Basti Therapy (Dr. Patel)</li>
        </ul>
      </section>

      {/* Notifications */}
      <section className="dashboard-card">
        <h2>🔔 Notifications</h2>
        <ul>
          <li>Reminder: Your next session is tomorrow at 10 AM</li>
          <li>Doctor Sharma added notes for your last therapy</li>
          <li>New Ayurveda diet plan uploaded</li>
        </ul>
      </section>

      {/* Health Records */}
      <section className="dashboard-card">
        <h2>📂 Health Records</h2>
        <p>Access your reports and doctor’s notes anytime.</p>
        <p>
        <a href="/Records">View Records</a>
      </p>
      </section>
    </div>
  );
}
