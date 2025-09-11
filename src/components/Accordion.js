import React, { useState } from "react";

const accordionData = [
  {
    title: "What is Panchakarma?",
    content:
      "Panchakarma is a traditional ayurvedic detox therapy that removes toxins (Ama) and restores the body's balance by utilizing five purificatory procedures.",
  },
  {
    title: "Benefits of Panchakarma",
    content:
      "It detoxifies the body, boosts immunity, improves digestion, relieves stress, and enhances mental clarity by clearing accumulated toxins.",
  },
  {
    title: "The Panchakarma Process",
    content:
      "The process involves Purva Karma (preparatory), Pradhana Karma (main therapies), and Paschat Karma (post-care) to achieve long-lasting wellness.",
  },
  {
    title: "Who Can Benefit from Panchakarma?",
    content:
      "Anyone seeking holistic health, relief from chronic ailments, stress, or simply rejuvenation can benefit from Panchakarma.",
  },
];

function Accordion() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="accordion-section">
      <h1>About Panchakarma</h1>
      <div className="accordion">
        {accordionData.map((item, index) => (
          <div key={index} className="accordion-item">
            <button
              className={`accordion-title ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => toggleAccordion(index)}
            >
              {item.title}
            </button>
            <div
              className={`accordion-content ${
                activeIndex === index ? "active" : ""
              }`}
              style={{
                maxHeight: activeIndex === index ? "180px" : "0px",
              }}
            >
              <p>{item.content}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Accordion;
