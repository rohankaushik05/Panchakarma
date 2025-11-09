import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Accordion from "./components/Accordion";
import Therapies from "./components/Therapies";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import Panchakarma from "./pages/Panchakarma";
import Records from "./pages/Records";
import Payment from "./pages/pay";   // ✅ Add this new import (you’ll create it next)

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <main>
                <Accordion />
                <Therapies />
                <Testimonials />
                <CTA />
              </main>
              <Footer />
            </>
          }
        />
        <Route path="/Login" element={<LoginPage />} />
        <Route path="/SignupPage" element={<SignupPage />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        <Route path="/Panchakarma" element={<Panchakarma />} />
        <Route path="/Records" element={<Records />} />
        <Route path="/payment" element={<Payment />} /> {/* ✅ New route */}
      </Routes>
    </Router>
  );
}

export default App;
