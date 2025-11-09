import React, { useState } from "react";
import "./Records.css";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const ViewRecords = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  const records = [
    { id: 1, therapy: "Vaman (Emesis)", date: "2025-08-01", doctor: "Dr. Sharma", notes: "Patient responded well. Light diet recommended.", document: "#" },
    { id: 2, therapy: "Virechan (Purgation)", date: "2025-08-10", doctor: "Dr. Verma", notes: "Mild weakness reported. Adequate hydration advised.", document: "#" },
    { id: 3, therapy: "Basti (Enema)", date: "2025-08-20", doctor: "Dr. Iyer", notes: "Significant relief in symptoms observed.", document: "#" },
  ];

  const healthData = [
    { id: 1, date: "2025-08-01", weight: 70, bp: 120, sugar: 95, range: "Normal", therapyNeeded: "Vaman", session: "Attended" },
    { id: 2, date: "2025-08-10", weight: 69.5, bp: 118, sugar: 92, range: "Healthy", therapyNeeded: "Virechan", session: "Attended" },
    { id: 3, date: "2025-08-20", weight: 69, bp: 117, sugar: 90, range: "Healthy", therapyNeeded: "Basti", session: "Missed" },
  ];

  // handle feedback submission
  const handleFeedback = (e) => {
    e.preventDefault();
    const form = e.target;

    const newFeedback = {
      therapy: form.therapy.value,
      symptoms: {
        headacheBefore: form.headacheBefore.value,
        headacheAfter: form.headacheAfter.value,
        digestionBefore: form.digestionBefore.value,
        digestionAfter: form.digestionAfter.value,
        jointPainBefore: form.jointPainBefore.value,
        jointPainAfter: form.jointPainAfter.value,
        fatigueBefore: form.fatigueBefore.value,
        fatigueAfter: form.fatigueAfter.value,
        stressBefore: form.stressBefore.value,
        stressAfter: form.stressAfter.value,
        skinBefore: form.skinBefore.value,
        skinAfter: form.skinAfter.value,
      },
      sideEffect: form.sideEffect.value,
      comfort: form.comfort.value,
      notes: form.notes.value,
    };

    setFeedbacks([...feedbacks, newFeedback]);
    form.reset();
  };

  return (
    <motion.div className="records-container" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
      
      {/* Therapy Records */}
      <h2>Therapy Records</h2>
      <motion.table className="records-table" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}>
        <thead>
          <tr>
            <th>ID</th><th>Therapy</th><th>Date</th><th>Doctor</th><th>Notes</th><th>Document</th>
          </tr>
        </thead>
        <tbody>
          {records.map((rec) => (
            <motion.tr key={rec.id} whileHover={{ scale: 1.02, backgroundColor: "#f9f9f9" }}>
              <td>{rec.id}</td><td>{rec.therapy}</td><td>{rec.date}</td><td>{rec.doctor}</td><td>{rec.notes}</td>
              <td><a href={rec.document} className="view-btn">View</a></td>
            </motion.tr>
          ))}
        </tbody>
      </motion.table>

      {/* Health Tracking */}
      <h2 className="mt-40">Health Tracking</h2>
      <motion.table className="records-table" initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
        <thead>
          <tr>
            <th>ID</th><th>Date</th><th>Weight</th><th>Blood Pressure</th><th>Blood Sugar</th><th>Status</th><th>Required Therapy</th><th>Session</th>
          </tr>
        </thead>
        <tbody>
          {healthData.map((data) => (
            <motion.tr key={data.id} whileHover={{ scale: 1.02, backgroundColor: "#eef6ff" }}>
              <td>{data.id}</td><td>{data.date}</td><td>{data.weight} kg</td><td>{data.bp}/80</td><td>{data.sugar} mg/dL</td>
              <td>{data.range}</td><td>{data.therapyNeeded}</td><td>{data.session}</td>
            </motion.tr>
          ))}
        </tbody>
      </motion.table>

      {/* 📊 Health Graph */}
      <motion.div className="chart-container mt-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <h2>Health Progress Graph</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={healthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="weight" stroke="#007bff" name="Weight (kg)" />
            <Line type="monotone" dataKey="bp" stroke="#28a745" name="Blood Pressure" />
            <Line type="monotone" dataKey="sugar" stroke="#dc3545" name="Blood Sugar" />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Integrated Feedback Form */}
      <h2 className="mt-40">Patient Feedback</h2>
      <form className="feedback-form" onSubmit={handleFeedback}>
        <select name="therapy" required>
          <option value="">Select Therapy</option>
          {records.map((rec) => <option key={rec.id} value={rec.therapy}>{rec.therapy}</option>)}
        </select>

        <h4>Symptoms (Rate 1–10)-Higher the number higher is the symptom</h4>
        <div className="symptom-group"><label>Headache:</label>
          <input type="number" name="headacheBefore" placeholder="Before" min="1" max="10" required />
          <input type="number" name="headacheAfter" placeholder="After" min="1" max="10" required />
        </div>
        <div className="symptom-group"><label>Digestive Issues:</label>
          <input type="number" name="digestionBefore" placeholder="Before" min="1" max="10" required />
          <input type="number" name="digestionAfter" placeholder="After" min="1" max="10" required />
        </div>
        <div className="symptom-group"><label>Joint Pain:</label>
          <input type="number" name="jointPainBefore" placeholder="Before" min="1" max="10" required />
          <input type="number" name="jointPainAfter" placeholder="After" min="1" max="10" required />
        </div>
        <div className="symptom-group"><label>Fatigue:</label>
          <input type="number" name="fatigueBefore" placeholder="Before" min="1" max="10" required />
          <input type="number" name="fatigueAfter" placeholder="After" min="1" max="10" required />
        </div>
        <div className="symptom-group"><label>Stress/Anxiety:</label>
          <input type="number" name="stressBefore" placeholder="Before" min="1" max="10" required />
          <input type="number" name="stressAfter" placeholder="After" min="1" max="10" required />
        </div>
        <div className="symptom-group"><label>Skin Problems:</label>
          <input type="number" name="skinBefore" placeholder="Before" min="1" max="10" required />
          <input type="number" name="skinAfter" placeholder="After" min="1" max="10" required />
        </div>

        <select name="sideEffect" required>
          <option value="">Side Effect</option>
          <option>None</option><option>Nausea</option><option>Headache</option>
          <option>Dizziness</option><option>Fatigue</option><option>Other</option>
        </select>

        <select name="comfort" required>
          <option value="">Comfort Rating</option>
          <option>1 - Poor</option><option>2</option><option>3</option><option>4</option><option>5 - Excellent</option>
        </select>

        <textarea name="notes" placeholder="Additional Notes"></textarea>
        <button type="submit">Submit Feedback</button>
      </form>

      {/* Display Submitted Feedback */}
      {feedbacks.length > 0 && (
        <div className="feedback-display">
          <h3>Submitted Feedback</h3>
          <ul>
            {feedbacks.map((f, index) => (
              <li key={index}>
                <strong>{f.therapy}</strong><br />
                🧠 Headache: {f.symptoms.headacheBefore} → {f.symptoms.headacheAfter} <br />
                🍽 Digestive: {f.symptoms.digestionBefore} → {f.symptoms.digestionAfter} <br />
                🦵 Joint Pain: {f.symptoms.jointPainBefore} → {f.symptoms.jointPainAfter} <br />
                ⚡ Fatigue: {f.symptoms.fatigueBefore} → {f.symptoms.fatigueAfter} <br />
                😟 Stress: {f.symptoms.stressBefore} → {f.symptoms.stressAfter} <br />
                🧴 Skin: {f.symptoms.skinBefore} → {f.symptoms.skinAfter} <br />
                ⚠ Side Effect: {f.sideEffect} | 🌟 Comfort: {f.comfort} <br />
                📝 Notes: {f.notes}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
};

export default ViewRecords;
