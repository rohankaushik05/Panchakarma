import React from "react";
import Hero from "../components/Hero";
import Accordion from "../components/Accordion";
import Therapies from "../components/Therapies";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

function LandingPage() {
  return (
    <main>
      <Hero />
      <Accordion />
      <Therapies />
      <Testimonials />
      <CTA />
    </main>
  );
}

export default LandingPage;   // 👈 must be here
