import React, { useState } from "react";

const therapies = [
  {
    name: "Vamana",
    img: "/images/Vamana.png",
    desc: "Therapeutic emesis for Kapha disorders, clearing mucus and toxins.",
  },
  {
    name: "Virechana",
    img: "/images/Virechana.png",
    desc: "Purgation therapy to eliminate Pitta-related toxins.",
  },
  {
    name: "Basti",
    img: "/images/Basti.png",
    desc: "Medicated enema for balancing Vata, excellent for chronic constipation and arthritis.",
  },
  {
    name: "Nasya",
    img: "/images/Nasya.png",
    desc: "Nasal therapy with herbal oils for sinus issues and migraines.",
  },
  {
    name: "Raktamokshana",
    img: "/images/Raktamokshana.png",
    desc: "Bloodletting therapy to remove blood toxins, beneficial for skin disorders and gout.",
  },
];

function Therapies() {
  const [modalData, setModalData] = useState(null);

  return (
    <section className="therapies-section">
      <h2>Explore Panchakarma Therapies</h2>
      <div className="therapies">
        {therapies.map((t, i) => (
          <div className="therapy-card" key={i}>
            <img src={t.img} alt={t.name} />
            <h3>{t.name}</h3>
            <p>{t.desc}</p>
            <button
              className="learn-more-btn"
              onClick={() => setModalData(t)}
            >
              Learn More
            </button>
          </div>
        ))}
      </div>

      {modalData && (
        <div className="modal-overlay" onClick={() => setModalData(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <span
              className="modal-close"
              onClick={() => setModalData(null)}
            >
              &times;
            </span>
            <h3>{modalData.name}</h3>
            <p>{modalData.desc}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Therapies;
