import React from "react";
import { Link } from "react-router-dom"; 

function CTA() {
  return (
    <section className="cta-section">
      <h2>Ready to Begin Your Wellness Journey?</h2>
      <p>
        Contact us today to schedule your consultation and experience the
        profound benefits of Panchakarma.
      </p>
      <Link to="/login">
        <button className="btn-primary">Book Appointment</button>
      </Link>
    </section>
  );
}

export default CTA;
