import React from "react";
import { Link } from "react-router-dom";
function Header() {
  return (
    <header>
      <div className="logo">
        <a href='/'><img src="/images/mainlogo.png" alt="logo" /></a>
      </div>
      <nav>
        <a href="/">Home</a>
        <a href="/About">About</a>
        <a href="/Panchakarma">Panchakarma</a>
        <a href="/Contact">Contact</a>
        <a href="/SignupPage">Signup</a>
      </nav>
      <Link to="/SignupPage">
              <button className="btn-primary">Book Appointment</button>
            </Link>
    </header>
  );
}

export default Header;

