import React from "react";
import "./styles/homeHero.css";
import { FaBriefcase, FaUserTie, FaFileAlt } from "react-icons/fa";

const HeroSection = () => {
  return (
    <section className="h-hero">
      
      {/* floating animated shapes */}
      <div className="h-h-hero-bg-shape shape1"></div>
      <div className="h-hero-bg-shape shape2"></div>
      <div className="h-hero-bg-shape shape3"></div>

      <div className="h-hero-container">

        {/* LEFT CONTENT */}
        <div className="h-hero-left">
          <h1>
            Your Gateway to <span>H1B Careers</span>
          </h1>

          <p>
            Discover verified job opportunities, track your H1B application,
            and connect with top employers through BeeData's advanced
            immigration career platform.
          </p>

          <div className="h-hero-buttons">
            <a href="#jobs" className="h-primary-btn">
              Explore Jobs
            </a>

            <button className="h-secondary-btn">
              Create Account
            </button>
          </div>

          <div className="h-hero-stats">
            <div>
              <h3>500+</h3>
              <p>Active Jobs</p>
            </div>

            <div>
              <h3>1200+</h3>
              <p>Candidates</p>
            </div>

            <div>
              <h3>95%</h3>
              <p>Success Rate</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE ANIMATED JOB CARDS */}
        <div className="h-hero-right">

          <div className="h-job-card card1">
            <FaBriefcase className="h-job-icon" />
            <div>
              <h4>Java Developer</h4>
              <p>New York • H1B</p>
            </div>
          </div>

          <div className="h-job-card card2">
            <FaUserTie className="h-job-icon" />
            <div>
              <h4>React Engineer</h4>
              <p>Texas • Sponsorship</p>
            </div>
          </div>

          <div className="h-job-card card3">
            <FaFileAlt className="h-job-icon" />
            <div>
              <h4>H1B Processing</h4>
              <p>Case Tracking</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HeroSection;