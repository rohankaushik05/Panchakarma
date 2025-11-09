import React from "react";
import "./Panchakarma.css";
import { useNavigate } from "react-router-dom"; // ✅ Correct import for React Router DOM

const therapies = [
  {
    id: 1,
    name: "Abhyanga",
    description:
      "A full-body warm oil massage to detoxify and rejuvenate the body.",
    duration: "60 mins",
    cost: "₹800",
  },
  {
    id: 2,
    name: "Shirodhara",
    description:
      "Gentle pouring of medicated oil on the forehead to calm the mind.",
    duration: "45 mins",
    cost: "₹1200",
  },
  {
    id: 3,
    name: "Pizhichil",
    description:
      "Warm oil therapy combined with gentle massage for relaxation and detox.",
    duration: "90 mins",
    cost: "₹1500",
  },
  {
    id: 4,
    name: "Kizhi",
    description:
      "Herbal poultice massage to relieve pain, stiffness, and fatigue.",
    duration: "60 mins",
    cost: "₹1000",
  },
];

export default function PanchakarmaPage() {
  const navigate = useNavigate(); // ✅ useNavigate replaces useRouter in React

  return (
    <div className="therapies-container">
      <div className="therapies-list">
        {therapies.map((therapy) => (
          <div key={therapy.id} className="therapy-card">
            <h2>{therapy.name}</h2>
            <p>{therapy.description}</p>
            <div className="therapy-info">
              <span>Duration: {therapy.duration}</span>
              <span>Cost: {therapy.cost}</span>
            </div>
            <button
              onClick={() => navigate("/payment")} // ✅ redirect to /payment page
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Book Therapy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
