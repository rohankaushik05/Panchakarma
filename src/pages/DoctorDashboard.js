import React from "react";
import "./DoctorDashboard.css";

function DoctorDashboard() {
  const doctor = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="doctor-dashboard">
      <header className="dashboard-header">
        <h1>Welcome, Dr. {doctor?.fullName || "Doctor"}</h1>
        <p>Your personalized dashboard</p>
      </header>

      <div className="dashboard-grid">
        <div className="card">
          <h2>Upcoming Sessions</h2>
          <ul>
            <li>10 Sept 2025 - Patient: Aman (Therapy: Panchakarma)</li>
            <li>11 Sept 2025 - Patient: Riya (Therapy: Shirodhara)</li>
          </ul>
        </div>

        <div className="card">
          <h2>Patient List</h2>
          <ul>
            <li>Rahul Sharma - Age 28</li>
            <li>Priya Verma - Age 35</li>
            <li>Aman Gupta - Age 42</li>
          </ul>
        </div>

        <div className="card">
          <h2>Notifications</h2>
          <ul>
            <li>New patient request from Rohan.</li>
            <li>Therapy schedule updated for Priya.</li>
            <li>Reminder: Weekly report submission due.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;
