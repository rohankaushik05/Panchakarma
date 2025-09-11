import React from "react";

const testimonials = [
  {
    text: "AyurSeva transformed my understanding of wellness. The therapies were deeply cleansing and nourishing.",
    name: "Priya Sharma",
  },
  {
    text: "The team at AyurSeva is incredibly knowledgeable and compassionate.",
    name: "Rohit Kumar",
  },
  {
    text: "I was skeptical at first, but Panchakarma exceeded every expectation. Profoundly peaceful experience!",
    name: "Anjali Desai",
  },
];

function Testimonials() {
  return (
    <section className="testimonials-section">
      <h2>What Our Clients Say</h2>
      <div className="testimonials">
        {testimonials.map((t, i) => (
          <div className="testimonial-card" key={i}>
            <p>"{t.text}"</p>
            <div className="client-meta">
              <span className="client-name">{t.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
